import { getSupabaseServer } from "@/lib/supabase/server";
import { getTodayString } from "@/lib/utils";
import type { DailyLog, Idea } from "@/types";

export async function getRecentLogs(limit = 30): Promise<DailyLog[]> {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("daily_logs")
    .select("*")
    .order("date", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getTodayLog(): Promise<DailyLog | null> {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("date", getTodayString())
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function upsertLog(
  payload: Partial<DailyLog> & { date: string }
): Promise<DailyLog> {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("daily_logs")
    .upsert(payload, { onConflict: "date" })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function getAllIdeas(): Promise<Idea[]> {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("ideas")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getIdeasToday(): Promise<Idea[]> {
  const supabase = getSupabaseServer();
  const today = getTodayString();
  const { data, error } = await supabase
    .from("ideas")
    .select("*")
    .gte("created_at", `${today}T00:00:00`)
    .lt("created_at", `${today}T23:59:59`)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function addIdea(content: string): Promise<Idea> {
  const supabase = getSupabaseServer();
  const { data, error } = await supabase
    .from("ideas")
    .insert({ content })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}
