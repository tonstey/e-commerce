import mongoose from "mongoose"
import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import dotenv from "dotenv";

import Product from "../models/product.model.js"
import s3 from "../config/s3client.js";
import productCategories from "../data/categories.js";


dotenv.config()

export const getAllProducts = async (req, res) => {
    let { limit=20, categories="All", priceSort="default", alphabetSort="default" } = req.query

    if (!productCategories.has(categories)) {
        categories = "All"
    }

    limit = parseInt(limit, 10)
    if (isNaN(limit) || limit < 0 || limit > Math.pow(2,32)){
        limit = 15
    }

    const findObject = {
        ...(categories != "All" && {tags: categories}),
    }
    const sortObject = {
        ...(priceSort !="default" && {price: priceSort === "desc" ? -1 : priceSort === "asc" ? 1 : 0}),
        ...(alphabetSort != "default" && {name: alphabetSort === "desc" ? -1 : alphabetSort === "asc" ? 1 : 0}),
    }

    try {
        const products = await Product.find(findObject).sort(sortObject).limit(limit)
        return res.status(200).json({success: true, data: products})
    }
    catch (error) {
        console.log("Error in fetching products: ", error.message)
        return res.status(500).json({success: false, message: "Server Error"})
    }
}

export const createProduct = async (req, res) => {
    const product = req.body

    if (!product.name || !product.price || !req.file ) {
        return res.status(400).json({success:false, message: "Provide all fields."})
    }

    try {
        const newProduct = new Product(product)
        
        const uploadParams = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: newProduct._id.toString(),
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
            ACL: "public-read",
        })
        await s3.send(uploadParams)
        const imageLink = `https://${process.env.BUCKET_NAME}.s3.${process.env.REGION}.amazonaws.com/${newProduct._id}`
        
        newProduct.set("imageLink", imageLink)
        await newProduct.save()
        
        return res.status(201).json({success:true, data: newProduct})
    }
    catch (error) {
        console.error("Error in creating product: ", error.message)
        return res.status(500).json({success: false, message: "Server Error"})
    }
}

export const getSpecificProduct = async (req, res) => {

    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success: false, message: "Invalid Product ID"})
    }

    try {
        const products = await Product.findById(id)
        return res.status(200).json({success: true, data: products})
    }
    catch (error) {
        console.log("Error in fetching product: ", error.message)
        return res.status(500).json({success: false, message: "Server Error"})
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params
    const product = req.body

    if (!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success: false, message: "Invalid Product ID"})
    }

    if (!product.name || !product.price || !req.file ) {
        return res.status(400).json({success:false, message: "Provide all fields."})
    }

    try {
        const uploadParams = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: id,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
            ACL: "public-read",
        })
        await s3.send(uploadParams)
        const imageLink = `https://${process.env.BUCKET_NAME}.s3.${process.env.REGION}.amazonaws.com/${id}`
        product.imageLink = imageLink
        const updatedProduct = await Product.findByIdAndUpdate(id, product, {new: true})
        return res.status(200).json({success: true, data: updatedProduct})
    }
    catch (error) {
        console.error("Error in updating product: ", error.message)
        return res.status(500).json({success: false, message: "Server Error"})
    }
}

export const deleteProduct = async (req, res) => {
    const {id} = req.params

    if (!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success: false, message: "Invalid Product ID"})
    }

    try {
        await Product.findByIdAndDelete(id)

        const deleteParams = new DeleteObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: id,
        })
      
        await s3.send(deleteParams)

        return res.status(200).json({success:true, message:"Product deleted"})
    }
    catch (error) {
        console.error("Error in deleting product: ", error.message)
        return res.status(500).json({success: false, message: "Server Error"})
    }
}