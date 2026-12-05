import { generateInterviewQuestions } from "../../utils/gemini.js";

export const generateQuestions = async (req, res) => {
    const { resumeText, jobDescription } = req.body || {};
    if (!resumeText || !jobDescription)
        return res.status(400).json({
            success: false,
            statusCode: 400,
            message: "Resume text and job description are required",
            error: null,
        });
    try {
        const result = await generateInterviewQuestions(resumeText, jobDescription);
        return res.status(200).json({
            success: true,
            statusCode: 200,
            message: "Questions generated",
            questions: result.questions,
            error: null,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            statusCode: 500,
            message: "Question generation failed",
            error: err.message,
        });
    }

}