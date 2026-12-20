import { createServerFn } from "@tanstack/react-start";
import { createPublicClient } from "./supabase-public.server";
import { todayInIndia } from "./vacancy-rules";

export const getVacancies = createServerFn({ method: "GET" }).handler(async () => {
  const supabasePublic = createPublicClient();
  const today = todayInIndia();
  const { data, error } = await supabasePublic
    .from("vacancies")
    .select("id, title, organization, posts, apply_from, last_date, official_url, created_at")
    .gte("last_date", today)
    .order("created_at", { ascending: false })
    .order("id")
    .limit(100);
  if (error) return { vacancies: [], today, error: true };
  return { vacancies: data, today, error: false };
});
