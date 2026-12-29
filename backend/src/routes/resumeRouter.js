import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js";
import { analyze, analyzeFile, deleteHistory, getHistory, getHistoryById } from "../controller/resumeController.js";
import upload from "../middleware/upload.js";
const router = express.Router();

router.post('/analyze', authMiddleware, analyze)
router.get("/history", authMiddleware, getHistory);
router.get("/history/:id", authMiddleware, getHistoryById);
router.delete("/history/:id", authMiddleware, deleteHistory);
router.post("/analyze-file", authMiddleware, (req, res, next) => {
  upload.single("resume")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, statusCode: 400, message: err.message, error: null });
    }
    next();
  });
}, analyzeFile);

export default router