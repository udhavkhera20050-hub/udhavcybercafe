export type FoundVacancy = {
  title: string;
  organization: string;
  posts: string;
  last_date: string;
  official_url: string;
  apply_from: string | null;
};

// Only official Indian government, education and public-bank domains count as sources.
const OFFICIAL_SUFFIXES = [".gov.in", ".nic.in", ".ac.in", ".edu.in", ".res.in", ".bank.in"];
const MAX_DAYS_AHEAD = 180;

export function todayInIndia(now: Date = new Date()): string {
  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function isOfficialUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && OFFICIAL_SUFFIXES.some((suffix) => host.endsWith(suffix));
  } catch {
    return false;
  }
}

// Removes citation markup the search model may append, such as "([site](https://…))".
export function cleanText(value: string, max: number): string {
  return value
    .replace(/\(\[[^\]]*\]\([^)]*\)\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s.]+$/, "")
    .slice(0, max);
}

/** Keeps a found vacancy only when it is still open and comes from an official source. */
export function acceptVacancy(found: FoundVacancy, today: string): FoundVacancy | null {
  const title = cleanText(found.title, 200);
  const organization = cleanText(found.organization, 150);
  const posts = cleanText(found.posts, 200);
  const official_url = found.official_url.trim();
  if (!title || !organization || official_url.length > 500) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(found.last_date)) return null;
  const last = Date.parse(`${found.last_date}T00:00:00Z`);
  const start = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(last) || new Date(last).toISOString().slice(0, 10) !== found.last_date) return null;
  if (last < start || last > start + MAX_DAYS_AHEAD * 86_400_000) return null;
  if (!isOfficialUrl(official_url)) return null;
  // An opening date is kept only when it is a real date on or before the last date.
  const from = found.apply_from ?? "";
  const opens = /^\d{4}-\d{2}-\d{2}$/.test(from) ? Date.parse(`${from}T00:00:00Z`) : NaN;
  const apply_from = !Number.isNaN(opens) && new Date(opens).toISOString().slice(0, 10) === from && opens <= last ? from : null;
  return { title, organization, posts, last_date: found.last_date, official_url, apply_from };
}
