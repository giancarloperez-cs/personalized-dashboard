import { NextRequest, NextResponse } from "next/server";
import { getTodayLog, upsertLog } from "@/lib/queries";
import { getTodayString } from "@/lib/utils";

export async function GET() {
  try {
    const log = await getTodayLog();
    return NextResponse.json(log);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { weight, did_exercise, did_calc, note } = body;
    const log = await upsertLog({
      date: getTodayString(),
      weight: weight !== undefined && weight !== "" ? Number(weight) : null,
      did_exercise: Boolean(did_exercise),
      did_calc: Boolean(did_calc),
      note: note || null,
    });
    return NextResponse.json(log);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
