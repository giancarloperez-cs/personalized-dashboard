import { NextRequest, NextResponse } from "next/server";
import { getRecentLogs } from "@/lib/queries";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const limit = parseInt(url.searchParams.get("limit") ?? "30", 10);
    const logs = await getRecentLogs(Math.min(limit, 365));
    return NextResponse.json(logs);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
