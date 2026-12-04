import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";
import { analyze } from "../controller/resumeController.js";
const router=express.Router();

router.post('/analyze',authMiddleware,analyze)

export default router