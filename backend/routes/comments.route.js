import express from "express";
import { createComment, deleteComment, editComment, getProductComments, getUserComments } from "../controllers/comments.controller.js";

const router = express.Router()

router.get("/user/:userID", getUserComments)
router.get("/product/:productID", getProductComments)
router.post("/create", createComment)
router.put("/:commentID", editComment)
router.delete("/:commentID", deleteComment)

export default router