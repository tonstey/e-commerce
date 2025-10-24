import User from "../models/user.model.js";
import * as argon2 from "argon2";
import JWT from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const addUser = async (req, res) => {
  try {
    const user = req.body;

    if (!user.username || !user.password || !user.email) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Fields." });
    }

    if (await User.exists({ username: user.username })) {
      return res
        .status(409)
        .json({ success: false, message: "Username already exists." });
    }
    if (await User.exists({ email: user.email })) {
      return res
        .status(409)
        .json({ success: false, message: "Email is already in use." });
    }

    if (user.password.length < 8) {
      return res
        .status(400)
        .json({ success: false, message: "Password is too short" });
    }
    if (!/^(?=.*[a-z]).*$/.test(user.password)) {
      return res.status(400).json({
        success: false,
        message: "Password needs to contain at least 1 lowercase letter.",
      });
    }
    if (!/^(?=.*[A-Z]).*$/.test(user.password)) {
      return res.status(400).json({
        success: false,
        message: "Password needs to contain at least 1 uppercase letter.",
      });
    }
    if (!/^(?=.*\d).*$/.test(user.password)) {
      return res.status(400).json({
        success: false,
        message: "Password needs to contain at least 1 digit.",
      });
    }
    if (!/^(?=.*[*@!#%&()^~{}]).*$/.test(user.password)) {
      return res.status(400).json({
        success: false,
        message: "Password needs to contain at least 1 special character.",
      });
    }

    const newUser = new User(user);
    await newUser.save();
    return res
      .status(200)
      .json({ success: true, message: "User Created Successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Fields." });
    }

    const existingUser = await User.findOne({ username: username });

    if (!existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User does not exist." });
    }
    const checkPassword = await argon2.verify(existingUser.password, password);

    if (!checkPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Incorrect Password." });
    }

    const token = JWT.sign({ username: username }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });
    return res.status(200).json({ success: true, data: token });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const getUserData = async (req, res) => {
  try {
    const { username } = req.user;

    if (!username) {
      res.status(400).json({ success: false, message: "Please input email." });
    }

    const existingUser = await User.find({ username: username });
    res.status(201).json({ success: true, data: existingUser });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const editCart = async (req, res) => {
  try {
    const { userID } = req.params;
    const { action } = req.query;
    const {
      productID,
      productName = "default",
      price = 100,
      quantity,
    } = req.body;

    if (!productID || !productName || !price || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid product name and quantity required",
      });
    }

    if (!["add", "remove"].includes(action)) {
      return res
        .status(400)
        .json({ success: false, message: "Action must be 'add' or 'remove'" });
    }

    const user = await User.findOne({ _id: userID });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const productIndex = user.shoppingCart.findIndex(
      (item) => item.productID.toString() === productID
    );

    if (action === "add") {
      if (productIndex >= 0) {
        user.shoppingCart[productIndex].quantity += Number(quantity);
      } else {
        user.shoppingCart.push({
          productID: productID,
          productName: productName,
          price: Number(price),
          quantity: Number(quantity),
        });
      }
    } else {
      // remove
      if (productIndex >= 0) {
        user.shoppingCart[productIndex].quantity -= 1;
        if (user.shoppingCart[productIndex].quantity <= 0) {
          user.shoppingCart.splice(productIndex, 1);
        }
      } else {
        return res
          .status(400)
          .json({ success: false, message: "Item doesn't exist in cart" });
      }
    }

    await user.save();
    res.status(200).json({
      success: true,
      data: user.shoppingCart,
      message: "Cart updated successfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
