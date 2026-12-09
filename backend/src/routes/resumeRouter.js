import express from "express"
import multer from "multer";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { analyze, analyzePdf, deleteHistory, getHistory } from "../controller/resumeController.js";
const router=express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/analyze',authMiddleware,analyze)
router.get("/history", authMiddleware, getHistory);
router.delete("/history/:id", authMiddleware, deleteHistory);
router.post("/analyze-pdf", authMiddleware, upload.single("resume"), analyzePdf);
export default router