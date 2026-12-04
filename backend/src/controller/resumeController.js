import { analyzeResume } from "../../utils/gemini.js";
import { prisma } from "../config/dbConnect.js";

export const analyze = async (req, res) => {
    const { resumeText, jobDescription } = req.body || {};
    if (!resumeText || !jobDescription) {
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: "Resume text and job description are required",
            error: null
        })
    }
    try {
        const analysis = await analyzeResume(resumeText, jobDescription);

        const saved = await prisma.analysis.create({
            data: {
                userId: req.user.id,
                resumeText,
                jobDescription,
                score: analysis.score,
                matchedSkills: analysis.matchedSkills,
                missingSkills: analysis.missingSkills,
                suggestions: analysis.suggestions,
            },
        });

        return res.status(200).json({ success: true, statusCode: 200, message: "Analysis complete", analysis: saved, error: null });
    } catch (error) {
        return res.status(500).json({
            success: false,
            statusCode: 500,
            message: "AI analysis failed",
            error: error.message
        });
    }
}

export const getHistory = async (req, res) => {
  const history = await prisma.analysis.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  return res.status(200).json({ success: true, statusCode: 200, message: "History fetched", history, error: null });
};