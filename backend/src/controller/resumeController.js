import { analyzeResumeDeep } from "../../utils/gemini.js";
import { prisma } from "../config/dbConnect.js";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";
import { analyzeSchema } from "../Validators/resumeValidator.js";

async function saveDeepAnalysis({ userId, resumeText, jobDescription, deep }) {
    return prisma.analysis.create({
        data: {
            userId,
            resumeText,
            jobDescription: jobDescription || null,
            score: Math.round(deep.scores.overall),
            matchedSkills: deep.matchedSkills,
            missingSkills: deep.missingSkills,
            suggestions: deep.suggestions,
            profile: deep.profile,
            scores: deep.scores,
            strengths: deep.strengths,
            weaknesses: deep.weaknesses,
            interviewPrep: deep.interviewPrep,
        },
    });
}

export const analyze = async (req, res) => {
    const parsed = analyzeSchema.safeParse(req.body || {});
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: parsed.error.issues[0].message,
            error: null
        })
    }
    const { resumeText, jobDescription } = parsed.data;
    try {
        const deep = await analyzeResumeDeep(resumeText, jobDescription);
        const saved = await saveDeepAnalysis({
            userId: req.user.id,
            resumeText,
            jobDescription,
            deep,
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

export const analyzeFile = async (req, res) => {
  const { jobDescription } = req.body || {};
  if (!req.file)
    return res.status(400).json({ success: false, statusCode: 400, message: "Resume file (PDF or DOCX) is required", error: null });

  const cleanJd = jobDescription?.trim() || null;
  const isPdf = req.file.mimetype === "application/pdf";
  let parser = null;
  try {
    let resumeText = "";
    if (isPdf) {
      parser = new PDFParse({ data: req.file.buffer });
      const parsed = await parser.getText();
      resumeText = parsed.text;
    } else {
      const parsed = await mammoth.extractRawText({ buffer: req.file.buffer });
      resumeText = parsed.value;
    }

    if (!resumeText || resumeText.trim().length < 30)
      return res.status(400).json({ success: false, statusCode: 400, message: "Could not extract text from this file", error: null });

    const deep = await analyzeResumeDeep(resumeText, cleanJd);
    const saved = await saveDeepAnalysis({
      userId: req.user.id,
      resumeText,
      jobDescription: cleanJd,
      deep,
    });
    return res.status(200).json({ success: true, statusCode: 200, message: "Analysis complete", analysis: saved, error: null });
  } catch (err) {
    return res.status(500).json({ success: false, statusCode: 500, message: "File analysis failed", error: err.message });
  } finally {
    if (parser) await parser.destroy();
  }
};

export const getHistoryById = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ success: false, statusCode: 400, message: "Invalid analysis ID", error: null });
  }
  try {
    const analysis = await prisma.analysis.findFirst({
      where: { id, userId: req.user.id },
    });
    if (!analysis) {
      return res.status(404).json({ success: false, statusCode: 404, message: "Analysis not found", error: null });
    }
    return res.status(200).json({ success: true, statusCode: 200, message: "Analysis fetched", analysis, error: null });
  } catch (err) {
    return res.status(500).json({ success: false, statusCode: 500, message: "Failed to fetch analysis", error: err.message });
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