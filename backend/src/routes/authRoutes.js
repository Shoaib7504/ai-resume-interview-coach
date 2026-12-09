import express from "express"
import { getMe, googleAuth, login, LogOut, register, updateMe } from "../controller/authController.js"
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router()

router.post('/register', register)
router.post('/login', login);
router.post('/logout', LogOut)
router.get('/me', authMiddleware, getMe)
router.post('/google', googleAuth)
router.patch('/me', authMiddleware, updateMe)


export default router
