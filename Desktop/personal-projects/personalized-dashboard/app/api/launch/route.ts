import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import { LAUNCHER_MODES } from "@/config/launcher-modes";

const execAsync = promisify(exec);

export async function POST(req: NextRequest) {
  const { mode } = await req.json();
  const modeConfig = LAUNCHER_MODES.find((m) => m.id === mode);

  if (!modeConfig) {
    return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
  }

  const results: { app: string; ok: boolean; error?: string }[] = [];

  for (const app of modeConfig.apps) {
    try {
      // Use heredoc to avoid quote escaping issues
      await execAsync(
        `osascript << 'APPLESCRIPT_EOF'\n${app.appleScript}\nAPPLESCRIPT_EOF`
      );
      results.push({ app: app.appName, ok: true });
    } catch (err) {
      console.error(`[launcher] Failed to launch ${app.appName}:`, err);
      results.push({ app: app.appName, ok: false, error: String(err) });
    }
  }

  return NextResponse.json({ mode, results });
}
