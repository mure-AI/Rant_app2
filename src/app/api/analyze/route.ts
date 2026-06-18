import { NextResponse } from "next/server";
import { analyzeRequestSchema } from "@/lib/validators";
import { analysisResultSchema } from "@/types/analysis";
import { detectSafetyLevel, urgentSafetyAnalysis } from "@/lib/safety";

/**
 * Fallback analysis when OpenAI is unavailable.
 * 
 * Uses keyword-based heuristics to classify emotion and problem type.
 * Always returns a valid AnalysisResult that matches the schema.
 */
function createFallbackAnalysis(inputText: string) {
  const lowerInput = inputText.toLowerCase();

  let emotion = "Overwhelmed";
  let problemType = "emotional overload";
  let safetyLevel: "normal" | "support" | "urgent" = "normal";

  if (lowerInput.includes("angry") || lowerInput.includes("mad") || lowerInput.includes("frustrated")) {
    emotion = "Frustrated";
    problemType = "conflict or blocked expectation";
  }

  if (lowerInput.includes("sad") || lowerInput.includes("lonely") || lowerInput.includes("hurt")) {
    emotion = "Heavy";
    problemType = "emotional pain or disconnection";
    safetyLevel = "support";
  }

  if (lowerInput.includes("anxious") || lowerInput.includes("worried") || lowerInput.includes("stressed")) {
    emotion = "Anxious";
    problemType = "stress or uncertainty";
  }

  if (
    lowerInput.includes("hurt myself") ||
    lowerInput.includes("kill myself") ||
    lowerInput.includes("end my life") ||
    lowerInput.includes("hurt someone")
  ) {
    emotion = "Unsafe";
    problemType = "immediate safety concern";
    safetyLevel = "urgent";
  }

  const result = {
    emotion,
    problemType,
    summary:
      "You seem to be carrying a lot at once, and the situation may feel harder because the thoughts are looping without a clear next move.",
    likelyProblem:
      "The main issue may be that your feelings, responsibilities, and expectations are tangled together, making it difficult to decide what deserves attention first.",
    whyItMightBeHappening:
      "This might be happening because several concerns are competing for attention at the same time, which can make the whole situation feel bigger and harder to sort through.",
    nextSteps:
      safetyLevel === "urgent"
        ? [
            "If you are in immediate danger, call emergency services now.",
            "Reach out to a trusted person and tell them you need immediate support.",
            "If you are in the U.S., call or text 988 for crisis support."
          ]
        : [
            "Write down the one part of this situation that feels most urgent.",
            "Name one thing that is outside your control right now.",
            "Choose one small action you can take in the next 10 minutes."
          ],
    safetyLevel
  };

  return analysisResultSchema.parse(result);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = analyzeRequestSchema.parse(body);

    // Check safety level FIRST, before any AI call
    const safetyLevel = detectSafetyLevel(payload.inputText);
    if (safetyLevel === "urgent") {
      // Return crisis resources immediately, skip LLM
      const urgentResult = urgentSafetyAnalysis(payload.inputText);
      return NextResponse.json(urgentResult);
    }

    // For now, use fallback (Day 4.5 will wire real OpenAI here)
    const analysis = createFallbackAnalysis(payload.inputText);

    return NextResponse.json(analysis);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Analysis failed.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}