export interface DailyLog {
  id: string;
  date: string; // "YYYY-MM-DD"
  weight: number | null;
  did_exercise: boolean;
  did_calc: boolean;
  note: string | null;
  created_at: string;
}

export interface Idea {
  id: string;
  content: string;
  created_at: string;
}

export type LaunchModeId = "coding" | "research" | "homework" | "nutrifind" | "chill";

export type AccentColor = "cyan" | "magenta" | "lime" | "blue";

export interface AppCommand {
  appName: string;
  appleScript: string;
}

export interface LauncherMode {
  id: LaunchModeId;
  label: string;
  icon: string;
  accentColor: AccentColor;
  apps: AppCommand[];
}
