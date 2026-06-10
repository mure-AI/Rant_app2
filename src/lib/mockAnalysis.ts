import type { AnalysisResult } from "@/types/analysis";

export function createMockAnalysis(inputText: string): AnalysisResult {
  const lowerInput = inputText.toLowerCase();

  let emotion = "Overwhelmed";

  if (lowerInput.includes("angry") || lowerInput.includes("mad") || lowerInput.includes("frustrated")) {
    emotion = "Frustrated";
  }

  if (lowerInput.includes("sad") || lowerInput.includes("lonely") || lowerInput.includes("hurt")) {
    emotion = "Heavy";
  }

  if (lowerInput.includes("anxious") || lowerInput.includes("worried") || lowerInput.includes("stressed")) {
    emotion = "Anxious";
  }

  return {
  emotion,
  problemType: "emotional overload",
  summary:
    "You seem to be carrying a lot at once, and the situation may feel harder because the thoughts are looping without a clear next move.",
  likelyProblem:
    "The main issue may be that your feelings, responsibilities, and expectations are tangled together, making it difficult to decide what deserves attention first.",
  whyItMightBeHappening:
    "When everything piles up, it can feel overwhelming because your brain is trying to solve too many things at once.",
  nextSteps: [
    "Write down the one part of this situation that feels most urgent.",
    "Name one thing that is outside your control right now.",
    "Choose one small action you can take in the next 10 minutes."
  ],
  safetyLevel: "normal"
}
}