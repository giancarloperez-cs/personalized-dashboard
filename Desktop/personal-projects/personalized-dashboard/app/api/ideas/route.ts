import { NextRequest, NextResponse } from "next/server";
import { getAllIdeas, addIdea } from "@/lib/queries";

export async function GET(req: NextRequest) {
  try {
    const ideas = await getAllIdeas();
    return NextResponse.json(ideas);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();
    if (!content?.trim()) {
      return NextResponse.json({ error: "Content required" }, { status: 400 });
    }
    const idea = await addIdea(content.trim());
    return NextResponse.json(idea, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
