import { z } from "zod";

export const analysisResultSchema = z.object({
  score: z.number().min(0).max(100),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  suggestions: z.array(z.string()),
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