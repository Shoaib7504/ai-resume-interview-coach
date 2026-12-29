import { z } from "zod";

export const analysisResultSchema = z.object({
  score: z.number().min(0).max(100),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  suggestions: z.array(z.string()),
  interviewPrep: z.object({
    jobMustKnowQuestions: z.array(
      z.object({
        question: z.string(),
        topic: z.string(),
        whyItMatters: z.string(),
        keyPoints: z.array(z.string()),
      })
    ),
    resumeBasedQuestions: z.array(
      z.object({
        question: z.string(),
        basedOn: z.string(),
        keyPoints: z.array(z.string()),
      })
    ),
  }),
});

export const interviewResultSchema = z.object({
  questions: z
    .array(
      z.object({
        question: z.string(),
        keyPoints: z.array(z.string()),
      })
    )
    .min(1),
});

const scoreNum = z.number().min(0).max(100);

export const deepAnalysisSchema = z.object({
  profile: z.object({
    summary: z.string(),
    experienceLevel: z.string(),
    targetRole: z.string(),
    claimedSkills: z.array(z.string()),
    evidencedSkills: z.array(z.string()),
    projects: z.array(
      z.object({
        name: z.string(),
        tech: z.array(z.string()),
        impact: z.string(),
      })
    ),
  }),
  scores: z.object({
    overall: scoreNum,
    ats: scoreNum,
    skillsMatch: scoreNum,
    projectDepth: scoreNum,
    impactClarity: scoreNum,
    formatting: scoreNum,
    verdict: z.string(),
  }),
  strengths: z.array(
    z.object({
      title: z.string(),
      evidence: z.string(),
    })
  ),
  weaknesses: z.array(
    z.object({
      area: z.string(),
      severity: z.enum(["high", "medium", "low"]),
      reason: z.string(),
      fix: z.string(),
    })
  ),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  suggestions: z.array(z.string()),
  interviewPrep: z.object({
    jobMustKnowQuestions: z.array(
      z.object({
        question: z.string(),
        topic: z.string(),
        whyItMatters: z.string(),
        keyPoints: z.array(z.string()),
      })
    ),
    resumeBasedQuestions: z.array(
      z.object({
        question: z.string(),
        basedOn: z.string(),
        keyPoints: z.array(z.string()),
      })
    ),
  }),
});