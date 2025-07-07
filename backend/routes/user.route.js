import express from "express";
import { addUser, getUserData, editCart, loginUser } from "../controllers/user.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const router = express.Router()

router.get("/", authenticate, getUserData)

router.post("/register", addUser)

router.post("/login", loginUser)

router.put("/editCart", authenticate, editCart)

export default router