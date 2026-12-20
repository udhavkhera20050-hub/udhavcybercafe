import { streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { acceptVacancy, todayInIndia, type FoundVacancy } from "./vacancy-rules";

const foundSchema = z.object({
  vacancies: z.array(z.object({
    title: z.string(),
    organization: z.string(),
    posts: z.string(),
    apply_from: z.string(),
    last_date: z.string(),
    official_url: z.string(),
  })).max(30),
});

const FOCUS_AREAS = [
  "central government recruitment: SSC, UPSC, Railway RRB and RRC, India Post, central ministries and central police forces (CRPF, BSF, CISF, ITBP, SSB)",
  "public sector banks and insurers (IBPS, SBI, RBI, NABARD, LIC), defence (Army, Navy, Air Force, Coast Guard), research bodies (CSIR, ICMR, DRDO, ISRO) and public sector companies",
  "state government recruitment: state public service commissions, state staff selection boards, state police, teaching and TET, high courts, and Delhi bodies such as DSSSB and Delhi Police",
];

function searchPrompt(today: string, focus: string) {
  return `Today is ${today}. Search the web for Indian government job vacancies and recruitment notifications useful to students and fresh job seekers (10th pass, 12th pass and graduates). Focus on ${focus}. Include every vacancy you can confirm that is either (a) open for online application right now with a last date on or after today, including those closing later this month, or (b) officially notified and opening for application soon. Use only official government or organisation websites as evidence, and give the exact official page URL where the notification or application is published. Never guess a date, post count or URL: leave out any vacancy you cannot confirm on an official site, and leave out any vacancy whose last date to apply is not published. Return up to 20 vacancies as plain text fields with no citations, links or markdown inside title, organization or posts.`;
}

const outputFormat = {
  type: "json_schema",
  name: "vacancies",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["vacancies"],
    properties: {
      vacancies: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["title", "organization", "posts", "apply_from", "last_date", "official_url"],
          properties: {
            title: { type: "string", description: "Short name of the recruitment or exam" },
            organization: { type: "string" },
            posts: { type: "string", description: "Number and kind of posts, or an empty string when not confirmed" },
            apply_from: { type: "string", description: "Date applications open as YYYY-MM-DD, or an empty string when not confirmed" },
            last_date: { type: "string", description: "Last date to apply as YYYY-MM-DD" },
            official_url: { type: "string" },
          },
        },
      },
    },
  },
} as const;

// On Lovable hosting the search runs through Lovable's AI key.
async function searchWithLovable(today: string, focus: string): Promise<string> {
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    tools: [{ type: "web_search" }],
    input: [{ role: "user", content: searchPrompt(today, focus) }],
    text: { format: outputFormat },
  });
  let text = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") text += event.delta;
  }
  return text;
}

// On other hosts (such as Vercel) Lovable's AI key does not exist, so the owner's own OpenAI key is used.
async function searchWithOpenAI(today: string, focus: string, apiKey: string): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env["OPENAI_MODEL"] || "gpt-6-astra",
      tools: [{ type: "web_search" }],
      input: [{ role: "user", content: searchPrompt(today, focus) }],
      text: { format: outputFormat },
    }),
  });
  if (!response.ok) throw new Error(`OpenAI search failed [${response.status}]: ${(await response.text()).slice(0, 500)}`);
  const body = (await response.json()) as { output?: { content?: { type?: string; text?: string }[] }[] };
  return (body.output ?? [])
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text ?? "")
    .join("");
}

async function searchVacancies(today: string, focus: string): Promise<FoundVacancy[]> {
  const openAiKey = process.env["OPENAI_API_KEY"];
  let text: string;
  if (process.env["LOVABLE_API_KEY"]) text = await searchWithLovable(today, focus);
  else if (openAiKey) text = await searchWithOpenAI(today, focus, openAiKey);
  else throw new Error("No AI key is configured: set OPENAI_API_KEY");
  return foundSchema.parse(JSON.parse(text)).vacancies;
}

// A link that the official site says does not exist is treated as wrong information.
async function linkExists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; UdhavCyberCafe/1.0)" },
    });
    await response.body?.cancel();
    return response.ok || response.status === 401 || response.status === 403;
  } catch {
    return false;
  }
}

export async function refreshVacancies() {
  const today = todayInIndia();
  // Each area is searched separately so more vacancies are found; one failed search does not stop the others.
  const searches = await Promise.allSettled(FOCUS_AREAS.map((focus) => searchVacancies(today, focus)));
  const found = searches.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  if (searches.every((result) => result.status === "rejected")) throw new Error("Every vacancy search failed");
  const seen = new Set<string>();
  const accepted = found.flatMap((item) => {
    const vacancy = acceptVacancy(item, today);
    if (!vacancy) return [];
    const key = `${vacancy.title.toLowerCase()}|${vacancy.official_url}`;
    if (seen.has(key)) return [];
    seen.add(key);
    return [vacancy];
  });
  const verified: FoundVacancy[] = [];
  for (let i = 0; i < accepted.length; i += 4) {
    const batch = accepted.slice(i, i + 4);
    const checks = await Promise.all(batch.map((item) => linkExists(item.official_url)));
    batch.forEach((item, index) => { if (checks[index]) verified.push(item); });
  }
  if (verified.length === 0) return { found: found.length, saved: 0 };
  return { found: found.length, saved: await saveVacancies(verified) };
}

async function saveVacancies(rows: FoundVacancy[]): Promise<number> {
  // Lovable hosting has the private database key.
  if (process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("vacancies")
      .upsert(rows, { onConflict: "title,official_url", ignoreDuplicates: true })
      .select("id");
    if (error) throw new Error(`Could not save vacancies: ${error.message}`);
    return data.length;
  }
  // Other hosts save through a database function that checks the write password and every row again.
  const writeSecret = process.env["VACANCY_WRITE_SECRET"];
  if (!writeSecret) throw new Error("No database write access is configured: set VACANCY_WRITE_SECRET");
  const { createPublicClient } = await import("./supabase-public.server");
  const { data, error } = await createPublicClient().rpc("save_vacancies", { p_secret: writeSecret, p_rows: rows });
  if (error) throw new Error(`Could not save vacancies: ${error.message}`);
  return data;
}
