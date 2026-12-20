import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, GraduationCap, Keyboard } from "lucide-react";
import { SiteLayout, CallButtons } from "@/components/SiteLayout";
import { SERVICE_GROUPS, SITE } from "@/data/site";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Udhav Cyber Cafe – PAN, Voter ID, IGNOU, DU SOL & Online Forms" },
      { name: "description", content: "Udhav Cyber Cafe: PAN card, voter ID, certificates, DigiLocker, IGNOU & DU SOL services, typing, PDF, PPT and online form filling." },
      { property: "og:title", content: "Udhav Cyber Cafe" },
      { property: "og:description", content: "All your online and government document work, done in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const icons = [FileText, GraduationCap, Keyboard];

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 py-20 md:py-28 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05]">
              All your online work,<br /><span className="text-primary">in one place.</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-xl">
              From PAN cards to IGNOU assignments — {SITE.name} handles government documents, university services and typing work quickly and correctly.
            </p>
            <p className="mt-4 text-lg font-semibold text-primary">Sit at home and get your work done — no need to go anywhere. Just contact us!</p>
            <div className="mt-8"><CallButtons /></div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7 shadow-hard">
            <p className="font-display font-bold text-lg mb-4">Popular services</p>
            <ul className="space-y-3">
              {["PAN Card", "Voter ID Card", "IGNOU Admission & Assignment", "DU SOL Admission", "DigiLocker Account", "Online Form Filling"].map((s) => (
                <li key={s} className="flex items-center gap-3 border-b border-border pb-3 last:border-0">
                  <span className="h-2 w-2 rounded-full bg-accent" />{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-12">
        <div className="flex flex-col gap-4 rounded-2xl bg-primary p-6 text-primary-foreground shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="min-w-0">
            <p className="font-display text-2xl font-bold">New vacancy updates for students</p>
            <p className="mt-1 opacity-90">See new government job vacancies with last dates and official notice links.</p>
          </div>
          <Link to="/vacancies" className="shrink-0 self-start rounded-full bg-background px-6 py-3 font-semibold text-foreground hover:opacity-90 sm:self-auto">View vacancies</Link>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold">Our Services</h2>
          <p className="mt-3 text-muted-foreground text-lg">Everything we offer — walk in or message us on WhatsApp for any work.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_GROUPS.map((group, groupIndex) => {
            const Icon = icons[groupIndex] ?? FileText;
            return group.items.map((service) => (
              <article
                key={service.name}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                    {group.title}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight">{service.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{service.desc}</p>
              </article>
            ));
          })}
        </div>
        <div className="mt-16 rounded-2xl bg-secondary p-8">
          <h3 className="font-display text-2xl font-bold mb-4">Need something else? Just ask!</h3>
          <CallButtons />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-5 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold">Visit us today or give us a call</h2>
          </div>
          <Link to="/contact" className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground">Contact us</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
