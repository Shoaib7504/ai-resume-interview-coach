import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { analysisResultSchema, deepAnalysisSchema, interviewResultSchema } from "../src/Validators/aiSchemas.js";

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

export async function analyzeResumeDeep(resumeText, jobDescription) {
    const safeResume = resumeText.slice(0, 15000);
    const safeJd = jobDescription ? jobDescription.trim().slice(0, 6000) : "";
    const hasJd = safeJd.length > 0;

    const jdBlock = hasJd
        ? `Target role / Job Description:\n${safeJd}`
        : `No job description was provided. Evaluate overall readiness for a junior full-stack / software developer role.`;

    const prompt = `You are a blunt, honest senior engineering hiring manager roasting a resume. No generic praise, no sugarcoating, and NEVER invent skills, metrics, projects, or experience not explicitly written in the resume.

${jdBlock}

Reply with ONLY valid JSON matching this exact shape:
{
  "profile": {
    "summary": string (2-3 sentence honest snapshot of who this candidate is based only on the resume),
    "experienceLevel": string (e.g. "Entry-level", "Junior", "Mid-level", "Senior"),
    "targetRole": string (best-fit or target role inferred from JD/resume),
    "claimedSkills": string[] (skills listed anywhere on the resume),
    "evidencedSkills": string[] (subset of skills backed by actual project/work usage in the resume),
    "projects": [ { "name": string, "tech": string[], "impact": string } ] (only projects present in the resume)
  },
  "scores": {
    "overall": number 0-100,
    "ats": number 0-100,
    "skillsMatch": number 0-100,
    "projectDepth": number 0-100,
    "impactClarity": number 0-100,
    "formatting": number 0-100,
    "verdict": string (1-2 blunt sentences explaining the main reason for the score)
  },
  "strengths": [ { "title": string, "evidence": string } ] (2-4 concrete strengths citing exact resume evidence),
  "weaknesses": [ { "area": string, "severity": "high" | "medium" | "low", "reason": string, "fix": string } ] (3-6 real gaps, vague bullets, or missing JD requirements),
  "matchedSkills": string[],
  "missingSkills": string[],
  "suggestions": string[] (3-5 short, concrete, high-leverage edits),
  "interviewPrep": {
    "jobMustKnowQuestions": [
      {
        "question": string,
        "topic": string (the JD requirement or missing skill this tests),
        "whyItMatters": string (1 sentence on why the interviewer will ask this for this role),
        "keyPoints": string[] (2-3 short bullet points a strong answer must cover)
      }
    ] (4-5 questions the candidate MUST know for this job according to the JD and their gaps),
    "resumeBasedQuestions": [
      {
        "question": string,
        "basedOn": string (the exact skill, project, or experience from their resume),
        "keyPoints": string[] (2-3 short bullet points probing what they actually built and learned)
      }
    ] (4-5 questions probing what they learned and built in their own resume)
  }
}

RESUME:
${safeResume}`;

    return generateValidated(prompt, deepAnalysisSchema);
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