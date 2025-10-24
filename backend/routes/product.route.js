import express from "express";
import multer from "multer";

import { createProduct, deleteProduct, getAllProducts, updateProduct, getSpecificProduct, getSomeProducts } from "../controllers/product.controller.js";

const router = express.Router()

const storage = multer.memoryStorage()
const upload = multer({storage: storage})

router.get("/", getAllProducts)
router.post("/create", upload.single("image"), createProduct)
router.get("/:id", getSpecificProduct)
router.post("/productSubset", getSomeProducts)
router.put("/:id", upload.single("image"), updateProduct)
router.delete("/:id", deleteProduct)

export default router