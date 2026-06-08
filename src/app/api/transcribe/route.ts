import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    transcript: "This is a placeholder transcript.",
  });
}
