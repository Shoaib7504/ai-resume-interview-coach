import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { analysisResultSchema, interviewResultSchema } from "../src/Validators/aiSchemas.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" }
});

function parseAiJson(text, schema) {
    let data;
    try {
        data = JSON.parse(text);
    } catch {
        throw new Error("AI returned invalid JSON");
    }
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
        throw new Error("AI response failed validation");
    }
    return parsed.data;
}

async function generateValidated(prompt, schema) {
    const result = await model.generateContent(prompt);
    try {
        return parseAiJson(result.response.text(), schema);
    } catch {
        const retry = await model.generateContent(
            prompt + "\n\nIMPORTANT: Your previous reply was not valid for the required format. Reply with ONLY the JSON object, no other text."
        );
        return parseAiJson(retry.response.text(), schema);
    }
}

export async function analyzeResume(resumeText, jobDescription) {
    const hasJd = jobDescription && jobDescription.trim().length > 0;
    const prompt = hasJd
        ? `You are an expert technical recruiter.
Compare the resume with the job description and reply with ONLY this JSON:
{ "score": number 0-100, "matchedSkills": string[], "missingSkills": string[], "suggestions": string[] }
Rules: score = how well the resume matches the JD. matchedSkills = skills in both. missingSkills = skills the JD requires but the resume lacks. suggestions = 3-5 short, concrete improvements.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}`
        : `You are an expert technical recruiter reviewing a resume with NO specific job description.
Judge the resume on overall quality and ATS readiness for a junior full-stack developer role, and reply with ONLY this JSON:
{ "score": number 0-100, "matchedSkills": string[], "missingSkills": string[], "suggestions": string[] }
Rules: score = overall strength of the resume. matchedSkills = strong skills clearly evidenced in the resume. missingSkills = important skills for a junior full-stack role that are absent — only list a skill if it is genuinely not evidenced anywhere. suggestions = 3-5 short, concrete improvements. Never invent skills, projects or experience that are not in the resume.

RESUME:
${resumeText}`;

    return generateValidated(prompt, analysisResultSchema);
}

export async function generateInterviewQuestions(resumeText, jobDescription) {
  const prompt = `You are an expert technical interviewer.
Based on the resume and job description, generate interview questions and reply with ONLY this JSON:
{ "questions": [ { "question": string, "keyPoints": string[] } ] }
Rules: 8-10 questions. Mix two kinds: (1) questions probing the experience and projects claimed in the resume, (2) questions targeting skills the job description requires that the resume lacks or shows weakly. keyPoints = 2-3 short bullet points a strong answer must cover.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}`;

  return generateValidated(prompt, interviewResultSchema);
}