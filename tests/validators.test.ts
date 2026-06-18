import { describe, it, expect } from "vitest";
import {
  analyzeRequestSchema,
  analysisResponseSchema,
  createEntrySchema
} from "../src/lib/validators";

describe("validators.ts — analyzeRequestSchema", () => {
  it("validates a minimal text analyze request", () => {
    const valid = {
      inputText: "This is a rant with at least twenty characters in it.",
      inputType: "text"
    };
    expect(() => analyzeRequestSchema.parse(valid)).not.toThrow();
  });

  it("defaults inputType to 'text'", () => {
    const input = { inputText: "This is a rant with at least twenty characters in it." };
    const parsed = analyzeRequestSchema.parse(input);
    expect(parsed.inputType).toBe("text");
  });

  it("trims whitespace from inputText", () => {
    const input = {
      inputText: "   Padded rant with at least twenty characters here.   "
    };
    const parsed = analyzeRequestSchema.parse(input);
    expect(parsed.inputText).toBe(
      "Padded rant with at least twenty characters here."
    );
  });

  it("rejects text shorter than 20 characters", () => {
    const invalid = { inputText: "short" };
    expect(() => analyzeRequestSchema.parse(invalid)).toThrow();
  });

  it("accepts voice input type", () => {
    const valid = {
      inputText: "This is a rant with at least twenty characters in it.",
      inputType: "voice"
    };
    const parsed = analyzeRequestSchema.parse(valid);
    expect(parsed.inputType).toBe("voice");
  });

  it("rejects invalid input types", () => {
    const invalid = {
      inputText: "This is a rant with at least twenty characters in it.",
      inputType: "invalid"
    };
    expect(() => analyzeRequestSchema.parse(invalid)).toThrow();
  });
});

describe("validators.ts — analysisResponseSchema", () => {
  it("validates a complete analysis response", () => {
    const valid = {
      emotion: "Frustrated",
      problemType: "work conflict",
      summary: "You seem frustrated at work.",
      likelyProblem: "Unmet expectations with a colleague.",
      whyItMightBeHappening: "Communication may have been unclear.",
      nextSteps: [
        "Take a 10-minute break.",
        "Write down the specific issue.",
        "Plan a conversation."
      ],
      safetyLevel: "normal"
    };
    expect(() => analysisResponseSchema.parse(valid)).not.toThrow();
  });

  it("validates support-level analysis", () => {
    const valid = {
      emotion: "Sad",
      problemType: "loneliness",
      summary: "You feel alone.",
      likelyProblem: "Disconnection from community.",
      whyItMightBeHappening: "Busy schedules can create isolation.",
      nextSteps: ["Reach out to one person.", "Plan a small gathering.", "Join a group."],
      safetyLevel: "support"
    };
    expect(() => analysisResponseSchema.parse(valid)).not.toThrow();
  });

  it("validates urgent-level analysis", () => {
    const valid = {
      emotion: "Unsafe",
      problemType: "immediate safety concern",
      summary: "Crisis resources provided.",
      likelyProblem: "Immediate support needed.",
      whyItMightBeHappening: "Current distress level is high.",
      nextSteps: [
        "Call 911.",
        "Call 988.",
        "Reach out to trusted person."
      ],
      safetyLevel: "urgent"
    };
    expect(() => analysisResponseSchema.parse(valid)).not.toThrow();
  });

  it("rejects invalid safety level", () => {
    const invalid = {
      emotion: "Test",
      problemType: "test",
      summary: "test",
      likelyProblem: "test",
      whyItMightBeHappening: "test",
      nextSteps: [],
      safetyLevel: "invalid"
    };
    expect(() => analysisResponseSchema.parse(invalid)).toThrow();
  });

  it("requires all fields", () => {
    const incomplete = {
      emotion: "Test",
      problemType: "test"
    };
    expect(() => analysisResponseSchema.parse(incomplete)).toThrow();
  });
});

describe("validators.ts — createEntrySchema", () => {
  it("validates a complete entry creation", () => {
    const valid = {
      inputType: "text",
      originalText:
        "This is my rant text that will be saved with at least twenty chars.",
      aiResponse: {
        emotion: "Frustrated",
        problemType: "work stress",
        summary: "Work pressure.",
        likelyProblem: "Too many tasks.",
        whyItMightBeHappening: "Unclear priorities.",
        nextSteps: ["Step 1", "Step 2", "Step 3"],
        safetyLevel: "normal"
      },
      audioUrl: null
    };
    expect(() => createEntrySchema.parse(valid)).not.toThrow();
  });

  it("allows voice entries with audio URL", () => {
    const valid = {
      inputType: "voice",
      originalText: "Transcribed voice input with at least twenty characters.",
      aiResponse: {
        emotion: "Anxious",
        problemType: "uncertainty",
        summary: "Decision anxiety.",
        likelyProblem: "Too many options.",
        whyItMightBeHappening: "Fear of wrong choice.",
        nextSteps: ["Step 1", "Step 2", "Step 3"],
        safetyLevel: "normal"
      },
      audioUrl: "user-id/entry-id.webm"
    };
    expect(() => createEntrySchema.parse(valid)).not.toThrow();
  });

  it("rejects missing originalText", () => {
    const invalid = {
      inputType: "text",
      aiResponse: {
        emotion: "Test",
        problemType: "test",
        summary: "test",
        likelyProblem: "test",
        whyItMightBeHappening: "test",
        nextSteps: [],
        safetyLevel: "normal"
      }
    };
    expect(() => createEntrySchema.parse(invalid)).toThrow();
  });
});
