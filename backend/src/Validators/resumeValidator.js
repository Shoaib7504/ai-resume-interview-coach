import { z } from "zod";

export const analyzeSchema = z.object({
  resumeText: z.string().trim().min(30, "Resume text is too short"),
  jobDescription: z.string().trim().optional(),
});