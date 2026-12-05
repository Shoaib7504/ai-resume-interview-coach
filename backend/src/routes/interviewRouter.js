import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";
import { generateQuestions } from "../controller/interviewController.js";
const router=express.Router();

router.post("/questions",authMiddleware,generateQuestions)

export default router;