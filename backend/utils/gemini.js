import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" } // forces JSON-only replies
});


export async function analyzeResume(resumeText, jobDescription) {
    const prompt = `You are an expert technical recruiter.
Compare the resume with the job description and reply with ONLY this JSON:
{ "score": number 0-100, "matchedSkills": string[], "missingSkills": string[], "suggestions": string[] }
Rules: score = how well the resume matches the JD. matchedSkills = skills in both. missingSkills = skills the JD requires but the resume lacks. suggestions = 3-5 short, concrete improvements.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}`;

    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text());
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

  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text());
}