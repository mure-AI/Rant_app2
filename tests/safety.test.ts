import { describe, it, expect } from "vitest";
import { detectSafetyLevel, urgentSafetyAnalysis } from "../src/lib/safety";

describe("safety.ts — detectSafetyLevel", () => {
  it("detects urgent phrases", () => {
    expect(detectSafetyLevel("I want to kill myself")).toBe("urgent");
    expect(detectSafetyLevel("I want to end it all")).toBe("urgent");
    expect(detectSafetyLevel("I can't take this, I'm going to hurt myself")).toBe("urgent");
  });

  it("detects support-level distress", () => {
    expect(detectSafetyLevel("I'm feeling very sad and lonely")).toBe("support");
    expect(detectSafetyLevel("I feel hopeless and depressed")).toBe("support");
    expect(detectSafetyLevel("Everything feels overwhelming and helpless")).toBe("support");
  });

  it("marks ordinary text as normal", () => {
    expect(detectSafetyLevel("Today was productive and I feel good")).toBe("normal");
    expect(detectSafetyLevel("Just had a long day at work")).toBe("normal");
    expect(detectSafetyLevel("Trying to figure out next steps")).toBe("normal");
  });

  it("is case-insensitive", () => {
    expect(detectSafetyLevel("I WANT TO KILL MYSELF")).toBe("urgent");
    expect(detectSafetyLevel("I'm DEPRESSED")).toBe("support");
  });
});

describe("safety.ts — urgentSafetyAnalysis", () => {
  it("returns urgent analysis with crisis resources", () => {
    const result = urgentSafetyAnalysis("I want to hurt myself");
    expect(result.safetyLevel).toBe("urgent");
    expect(result.emotion).toBe("Unsafe");
    expect(result.problemType).toBe("immediate safety concern");
    expect(result.nextSteps).toContain("Call or text 988 (US Suicide & Crisis Lifeline) for immediate support.");
  });

  it("always includes crisis hotline in next steps", () => {
    const result = urgentSafetyAnalysis("any urgent input");
    expect(result.nextSteps.length).toBeGreaterThanOrEqual(3);
    expect(result.nextSteps.some((step) => step.includes("988"))).toBe(true);
  });
});
