import express from "express"
import { getMe, login, LogOut, register } from "../controller/authController.js"
import { authMiddleware } from "../middleware/authMiddleware.js";
const router =express.Router()

router.post('/register',register)
router.post('/login',login);
router.post('/logout',LogOut)
router.get('/me',authMiddleware,getMe)


export default router
