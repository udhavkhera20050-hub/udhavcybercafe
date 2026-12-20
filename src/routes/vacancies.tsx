import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { SiteLayout, CallButtons } from "@/components/SiteLayout";
import { getVacancies } from "@/lib/vacancies.functions";

const vacanciesQuery = queryOptions({ queryKey: ["vacancies"], queryFn: () => getVacancies() });

export const Route = createFileRoute("/vacancies")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "New Vacancy Updates – Udhav Cyber Cafe" },
      { name: "description", content: "New government job vacancies with last dates and official notice links. Get your application form filled by Udhav Cyber Cafe." },
      { property: "og:title", content: "New Vacancy Updates – Udhav Cyber Cafe" },
      { property: "og:description", content: "New government job vacancies with last dates and official notice links." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(vacanciesQuery),
  errorComponent: () => (
    <SiteLayout><p role="alert" className="mx-auto max-w-3xl px-5 py-16 text-lg">We couldn't load vacancy updates right now. Please try again later.</p></SiteLayout>
  ),
  notFoundComponent: () => <SiteLayout><p className="mx-auto max-w-3xl px-5 py-16 text-lg">Page not found.</p></SiteLayout>,
  component: Vacancies,
});

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Vacancies() {
  const { data } = useSuspenseQuery(vacanciesQuery);
  const today = data.today;
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-5 py-16">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold">New Vacancy Updates</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          New government job vacancies that are open for application or opening soon. Always read the official notice before applying — and contact us to get your form filled.
        </p>
        <div className="mt-6"><CallButtons /></div>
        {data.error ? (
          <p role="alert" className="mt-10 text-lg font-semibold text-destructive">We couldn't load vacancy updates right now. Please try again later.</p>
        ) : data.vacancies.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-border bg-card p-6 text-lg shadow-soft">No new vacancies to show right now. Please check again soon.</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {data.vacancies.map((vacancy) => (
              <article key={vacancy.id} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="text-sm font-bold text-primary">{vacancy.organization}</p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight">{vacancy.title}</h2>
                {vacancy.posts && <p className="mt-3 text-base text-muted-foreground">{vacancy.posts}</p>}
                {vacancy.apply_from && vacancy.apply_from > today && (
                  <p className="mt-4 font-semibold text-primary">Upcoming — applications open from {dateFormat.format(new Date(`${vacancy.apply_from}T00:00:00Z`))}</p>
                )}
                <p className="mt-4 font-semibold">Last date to apply: {dateFormat.format(new Date(`${vacancy.last_date}T00:00:00Z`))}</p>
                <a
                  href={vacancy.official_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-w-0 items-center gap-2 self-start rounded-full border-2 border-primary px-5 py-2.5 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Official notice <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
