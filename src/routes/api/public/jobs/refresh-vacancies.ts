import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";
import { refreshVacancies } from "@/lib/vacancies.server";

async function run() {
  try {
    return Response.json({ success: true, ...(await refreshVacancies()) });
  } catch (error) {
    console.error("Vacancy refresh failed", error);
    return Response.json({ success: false }, { status: 500 });
  }
}

// Vercel Cron calls with GET and "Authorization: Bearer <CRON_SECRET>".
async function isVercelCron(request: Request): Promise<boolean> {
  const secret = process.env["CRON_SECRET"];
  const match = /^Bearer ([^\s,]+)$/.exec(request.headers.get("authorization") ?? "");
  const token = match?.[1];
  if (!secret || secret.length < 16 || !token) return false;
  const { createHash, timingSafeEqual } = await import("node:crypto");
  const digest = (value: string) => createHash("sha256").update(value, "utf8").digest();
  return timingSafeEqual(digest(token), digest(secret));
}

export const Route = createFileRoute("/api/public/jobs/refresh-vacancies")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      // Lovable's daily job.
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;
        return run();
      },
      // Vercel's daily job.
      GET: async ({ request }) => {
        if (!(await isVercelCron(request))) return new Response("Unauthorized", { status: 401 });
        return run();
      },
    },
  },
});
