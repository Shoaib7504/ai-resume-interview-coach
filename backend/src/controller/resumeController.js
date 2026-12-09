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

import { PDFParse } from "pdf-parse";

export const analyzePdf = async (req, res) => {
  const { jobDescription } = req.body;
  if (!req.file)
    return res.status(400).json({ success: false, statusCode: 400, message: "Resume PDF is required", error: null });
  if (!jobDescription)
    return res.status(400).json({ success: false, statusCode: 400, message: "Job description is required", error: null });

  const parser = new PDFParse({ data: req.file.buffer });
  try {
    const parsed = await parser.getText();
    const resumeText = parsed.text;
    if (!resumeText || resumeText.trim().length < 30)
      return res.status(400).json({ success: false, statusCode: 400, message: "Could not extract text from this PDF", error: null });

    const analysis = await analyzeResume(resumeText, jobDescription);
    const saved = await prisma.analysis.create({
      data: { userId: req.user.id, resumeText, jobDescription,
        score: analysis.score, matchedSkills: analysis.matchedSkills,
        missingSkills: analysis.missingSkills, suggestions: analysis.suggestions },
    });
    return res.status(200).json({ success: true, statusCode: 200, message: "Analysis complete", analysis: saved, error: null });
  } catch (err) {
    return res.status(500).json({ success: false, statusCode: 500, message: "PDF analysis failed", error: err.message });
  } finally {
    await parser.destroy();
  }
};

export const deleteHistory = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ success: false, statusCode: 400, message: "Invalid analysis ID", error: null });
  }
  try {
    const deleted = await prisma.analysis.deleteMany({
      where: { id, userId: req.user.id },
    });
    if (deleted.count === 0) {
      return res.status(404).json({ success: false, statusCode: 404, message: "Analysis not found", error: null });
    }
    return res.status(200).json({ success: true, statusCode: 200, message: "Analysis deleted", error: null });
  } catch (err) {
    return res.status(500).json({ success: false, statusCode: 500, message: "Failed to delete analysis", error: err.message });
  }
};