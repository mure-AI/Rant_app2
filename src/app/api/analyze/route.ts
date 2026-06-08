import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    summary: "This is a placeholder analysis.",
    emotion: "unclear",
    problemType: "unknown",
    nextSteps: [],
  });
}
