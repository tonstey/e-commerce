import express from "express";
import { createComment, deleteComment, editComment, getProductComments, getUserComments } from "../controllers/comments.controller.js";

const router = express.Router()

router.get("/:userID", getUserComments)
router.get("/:productID", getProductComments)
router.post("/", createComment)
router.put("/:commentID", editComment)
router.delete("/:commentID", deleteComment)

export default router