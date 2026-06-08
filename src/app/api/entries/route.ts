import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    entries: [],
  });
}

export async function POST() {
  return NextResponse.json({
    id: "placeholder-entry-id",
  });
}
