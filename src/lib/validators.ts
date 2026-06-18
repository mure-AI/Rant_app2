import { z } from "zod";
import { analysisResultSchema } from "@/types/analysis";

/**
 * Schema for incoming analyze API requests.
 * 
 * Properties:
 * - inputText: The user's rant, minimum 20 characters
 * - inputType: Either "text" or "voice"; defaults to "text"
 */
export const analyzeRequestSchema = z.object({
  inputText: z.string().trim().min(20, "Please provide at least 20 characters."),
  inputType: z.enum(["text", "voice"]).optional().default("text")
});

/**
 * Schema for the API response (mirrors AnalysisResult).
 * 
 * Used to validate OpenAI or fallback outputs before returning to client.
 */
export const analysisResponseSchema = analysisResultSchema;

/**
 * Schema for saving an entry to the database (Day 6+).
 * 
 * Properties:
 * - inputType: "text" or "voice"
 * - originalText: The user's input
 * - aiResponse: Full AnalysisResult from analyze
 * - audioUrl: Optional path to stored recording
 */
export const createEntrySchema = z.object({
  inputType: z.enum(["text", "voice"]),
  originalText: z.string().min(1),
  aiResponse: analysisResultSchema,
  audioUrl: z.string().nullable().optional()
});

// Type exports for convenience
export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;
export type AnalysisResponse = z.infer<typeof analysisResponseSchema>;
export type CreateEntryInput = z.infer<typeof createEntrySchema>;
