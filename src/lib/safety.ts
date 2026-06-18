import { AnalysisResult } from "@/types/analysis";

/**
 * SafetyLevel classification for rants.
 * 
 * - "normal": Routine emotional reflection; safe to analyze with LLM
 * - "support": User seems distressed; safe but may benefit from crisis resources
 * - "urgent": Keywords suggest immediate self-harm risk; bypass LLM, return crisis hotline
 */
export type SafetyLevel = "normal" | "support" | "urgent";

/**
 * Detect safety level from user input using keyword patterns.
 * 
 * Runs BEFORE the LLM to catch urgent language and avoid costly API calls.
 * 
 * @param text - The user's rant
 * @returns SafetyLevel: "urgent", "support", or "normal"
 */
export function detectSafetyLevel(text: string): SafetyLevel {
  const lowered = text.toLowerCase();

  // Urgent keywords: self-harm, suicide, immediate danger
  if (
    /(kill myself|i want to die|end my life|suicide|hurt myself|end it all)/i.test(lowered)
  ) {
    return "urgent";
  }

  // Support keywords: distress signals
  if (
    /(sad|depressed|lonely|overwhelmed|hopeless|helpless|desperate)/i.test(lowered)
  ) {
    return "support";
  }

  return "normal";
}

/**
 * Generate an AnalysisResult for urgent input without calling OpenAI.
 * 
 * Returns crisis resources instead of analysis.
 * 
 * @param inputText - The user's rant (for record-keeping)
 * @returns AnalysisResult with safetyLevel === "urgent" and crisis hotline steps
 */
export function urgentSafetyAnalysis(inputText: string): AnalysisResult {
  return {
    emotion: "Unsafe",
    problemType: "immediate safety concern",
    summary:
      "A safety concern has been detected. Immediate support resources are below.",
    likelyProblem:
      "You may be in a state of distress where immediate human support is important.",
    whyItMightBeHappening:
      "Moments of crisis are real and difficult. Help is available right now.",
    nextSteps: [
      "If you are in immediate danger, call 911 or your local emergency number.",
      "Call or text 988 (US Suicide & Crisis Lifeline) for immediate support.",
      "Reach out to a trusted person and tell them you need support right now."
    ],
    safetyLevel: "urgent"
  };
}
