import { z } from "zod";

export const analysisResultSchema = z
  .object({
    emotion: z.string(),
    problemType: z.string(),
    summary: z.string(),
    likelyProblem: z.string(),
    whyItMightBeHappening: z.string(),
    nextSteps: z.array(z.string()),
    safetyLevel: z.enum(["normal", "support", "urgent"])
  })
  .strict();

export type AnalysisResult = z.infer<typeof analysisResultSchema>;