import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";
import { analyze, getHistory } from "../controller/resumeController.js";
const router=express.Router();

router.post('/analyze',authMiddleware,analyze)
router.get("/history", authMiddleware, getHistory);

export default router