import { analyzeResume } from "../../utils/gemini.js";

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
        return res.status(200).json({
            success: true,
            statusCode: 200,
            message: "Analysis complete",
            analysis,
            error: null
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            statusCode: 500,
            message: "AI analysis failed",
            error: error.message
        });
    }
}