import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "../models/product.model.js";
import productCategories from "../data/categories.js";

import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import s3 from "../config/s3client.js";

dotenv.config();

export const getAllProducts = async (req, res) => {
  try {
    let {
      limit = 20,
      categories = "All",
      priceSort = "default",
      alphabetSort = "default",
    } = req.query;

    if (!productCategories.has(categories)) {
      categories = "All";
    }

    limit = parseInt(limit, 10);
    if (isNaN(limit) || limit < 0 || limit > Math.pow(2, 32)) {
      limit = 15;
    }

    const findObject = {
      ...(categories != "All" && { tag: categories }),
    };

    const sortObject = {
      ...(priceSort != "default" && {
        price: priceSort === "desc" ? -1 : priceSort === "asc" ? 1 : 0,
      }),
      ...(alphabetSort != "default" && {
        name: alphabetSort === "desc" ? -1 : alphabetSort === "asc" ? 1 : 0,
      }),

      createdAt: -1,
    };

    const products = await Product.find(findObject)
      .sort(sortObject)
      .limit(limit);
    const productCount = await Product.countDocuments({});

    return res.status(200).json({
      success: true,
      data: { products: products, count: productCount },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSpecificProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid Product ID" });
    }

    const products = await Product.findById(id);
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSomeProducts = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids)) {
      return res
        .status(404)
        .json({ success: false, message: "IDs are in invalid format" });
    }
    if (!ids.every((id) => mongoose.Types.ObjectId.isValid(id))) {
      return res
        .status(404)
        .json({ success: false, message: "These IDs aren't valid" });
    }

    const products = await Product.find({ _id: { $in: ids } });
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = JSON.parse(req.body.product);
    const image = req.file;

    if (!product.name || !product.price) {
      return res
        .status(400)
        .json({ success: false, message: "Provide all fields." });
    }

    const newProduct = new Product(product);

    if (image) {
      const uploadParams = new PutObjectCommand({
        Bucket: process.env.BUCKET_NAME,
        Key: newProduct._id.toString(),
        Body: image.buffer,
        ContentType: image.mimetype,
        ACL: "public-read",
      });
      await s3.send(uploadParams);
      const imageLink = `https://${process.env.BUCKET_NAME}.s3.${process.env.REGION}.amazonaws.com/${newProduct._id}`;
      newProduct.set("imageLink", imageLink);
    }

    await newProduct.save();

    return res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = JSON.parse(req.body.product);
    const image = req.file;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid Product ID" });
    }

    if (!product.name || !product.price) {
      return res
        .status(400)
        .json({ success: false, message: "Provide all fields." });
    }

    if (image) {
      const uploadParams = new PutObjectCommand({
        Bucket: process.env.BUCKET_NAME,
        Key: id,
        Body: image.buffer,
        ContentType: image.mimetype,
        ACL: "public-read",
      });
      await s3.send(uploadParams);
      const imageLink = `https://${process.env.BUCKET_NAME}.s3.${process.env.REGION}.amazonaws.com/${id}`;
      product.imageLink = imageLink;
    }
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    return res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid Product ID" });
    }

    console.log("hi");
    await Product.findByIdAndDelete(id);
    console.log("bye");
    const deleteParams = new DeleteObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: id,
    });

    await s3.send(deleteParams);

    return res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
