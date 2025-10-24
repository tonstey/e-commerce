import mongoose from "mongoose";
import Comment from "../models/comments.model.js";
import Product from "../models/product.model.js";

export const getUserComments = async (req, res) => {
  try {
    const { userID } = req.params;
    let { limit = 15, sort = "desc" } = req.query;

    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User ID" });
    }

    if (sort != "desc" && sort != "asc") {
      sort = "desc";
    }

    limit = parseInt(limit, 10);
    if (isNaN(limit) || limit < 0 || limit > Math.pow(2, 32)) {
      limit = 15;
    }

    const commentList = await Comment.find({ userID: userID })
      .sort({ reviewDate: sort === "desc" ? -1 : 1 })
      .limit(limit);
    return res.status(200).json({ success: true, data: commentList });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductComments = async (req, res) => {
  try {
    const { productID } = req.params;
    let { limit = 15, sort = "desc" } = req.query;

    if (!mongoose.Types.ObjectId.isValid(productID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    if (sort != "desc" && sort != "asc") {
      sort = "desc";
    }

    limit = parseInt(limit, 10);
    if (isNaN(limit) || limit < 0 || limit > Math.pow(2, 32)) {
      limit = 15;
    }

    const commentList = await Comment.find({ productID: productID })
      .sort({ reviewDate: sort === "desc" ? -1 : 1 })
      .limit(limit);
    const commentAmt = await Comment.countDocuments({ productID: productID });
    return res.status(200).json({
      success: true,
      data: { commentList: commentList, commentAmt: commentAmt },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createComment = async (req, res) => {
  try {
    let commentDetails = req.body;
    commentDetails.rating = Number(commentDetails.rating);

    if (
      !commentDetails.productID ||
      !commentDetails.userID ||
      !commentDetails.rating ||
      !commentDetails.reviewName ||
      !commentDetails.reviewDescription
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Fields." });
    }

    if (!mongoose.Types.ObjectId.isValid(commentDetails.userID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User ID" });
    }

    if (!mongoose.Types.ObjectId.isValid(commentDetails.productID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    if (commentDetails.rating > 5 || commentDetails.rating < 0) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Rating" });
    }

    const comment = new Comment(commentDetails);
    await comment.save();

    const product = await Product.findById(commentDetails.productID);
    product.ratings[commentDetails.userID] = {
      name: commentDetails.reviewName,
      rating: commentDetails.rating,
    };
    await product.save();

    return res
      .status(200)
      .json({ success: true, message: "Comment Created Successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const editComment = async (req, res) => {
  const { commentID } = req.params;
  let commentDetails = req.body;
  commentDetails.rating = Number(commentDetails.rating);

  if (
    !commentDetails.productID ||
    !commentDetails.userID ||
    !commentDetails.rating ||
    !commentDetails.reviewName ||
    !commentDetails.reviewDescription
  ) {
    return res.status(400).json({ success: false, message: "Missing Fields." });
  }

  if (!mongoose.Types.ObjectId.isValid(commentDetails.userID)) {
    return res.status(400).json({ success: false, message: "Invalid User ID" });
  }

  if (!mongoose.Types.ObjectId.isValid(commentDetails.productID)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid Product ID" });
  }

  if (!mongoose.Types.ObjectId.isValid(commentID)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid Comment ID" });
  }

  if (commentDetails.rating > 5 || commentDetails.rating < 1) {
    return res.status(400).json({ success: false, message: "Invalid Rating" });
  }

  try {
    await Comment.findByIdAndUpdate(commentID, commentDetails, { new: true });
    const product = await Product.findById(commentDetails.productID);
    product.ratings.set(commentDetails.userID, {
      name: commentDetails.reviewName,
      rating: commentDetails.rating,
    });
    await product.save();
    return res
      .status(200)
      .json({ success: true, message: "Comment Updated Successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { commentID } = req.params;
    const { productID, userID } = req.body;

    if (!mongoose.Types.ObjectId.isValid(commentID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Comment ID" });
    }

    if (!mongoose.Types.ObjectId.isValid(productID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid User ID" });
    }

    await Comment.findByIdAndDelete(commentID);

    const product = await Product.findById(productID);
    product.ratings.delete(userID);

    return res
      .status(200)
      .json({ success: true, message: "Comment Deleted Successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
