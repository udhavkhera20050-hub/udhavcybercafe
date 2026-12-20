import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { SITE, WHATSAPP_URL } from "@/data/site";

export function SiteLayout({ children }: { children: ReactNode }) {
  const nav = "text-sm sm:text-base font-semibold text-muted-foreground hover:text-foreground transition-colors";
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-5xl px-3 sm:px-5 min-h-16 py-2 sm:py-0 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <Link to="/" className="font-display text-sm sm:text-xl font-extrabold whitespace-nowrap">
            Udhav <span className="text-primary">Cyber Cafe</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-6">
            <Link to="/" className={nav} activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>Home</Link>
            <Link to="/" hash="services" className={nav}>Services</Link>
            <Link to="/vacancies" className={nav} activeProps={{ className: "text-foreground" }}>Vacancies</Link>
            <Link to="/contact" className={nav} activeProps={{ className: "text-foreground" }}>Contact</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-5xl px-5 py-8 pr-24 flex flex-col sm:flex-row justify-between gap-4 text-base text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <p>{SITE.owner} · {SITE.phone}</p>
        </div>
      </footer>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${SITE.owner} on WhatsApp`}
        title={`WhatsApp ${SITE.owner} · ${SITE.phone}`}
        className="fixed bottom-5 right-5 z-30 h-14 w-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

export function CallButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`tel:+${SITE.phoneRaw}`} aria-label={`Call ${SITE.owner} at ${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90">
        <Phone className="h-4 w-4" /> Call Now
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`Chat with ${SITE.owner} on WhatsApp`} className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-5 py-3 font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
