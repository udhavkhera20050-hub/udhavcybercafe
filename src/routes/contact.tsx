import { createFileRoute } from "@tanstack/react-router";
import { Phone, User } from "lucide-react";
import { SiteLayout, CallButtons } from "@/components/SiteLayout";
import { SITE } from "@/data/site";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { enquirySchema } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiries.functions";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contact – Udhav Cyber Cafe" },
      { name: "description", content: "Visit, call or WhatsApp Udhav Cyber Cafe for documents, IGNOU, DU SOL and typing work." },
      { property: "og:title", content: "Contact – Udhav Cyber Cafe" },
      { property: "og:description", content: "Call or WhatsApp Udhav Cyber Cafe for help with your online work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [validationError, setValidationError] = useState("");
  const sendEnquiry = useServerFn(submitEnquiry);
  const enquiry = useMutation({ mutationFn: sendEnquiry });
  const rows = [
    { Icon: User, label: "Contact Person", value: SITE.owner },
    { Icon: Phone, label: "Phone / WhatsApp", value: SITE.phone },
  ];
  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-4xl md:text-5xl font-extrabold">Contact Us</h1>
        <p className="mt-3 text-lg text-muted-foreground">Visit our shop or contact us from home — we will take care of the rest.</p>
        <div className="mt-8 rounded-2xl bg-primary p-6 text-primary-foreground shadow-soft">
          <p className="font-display text-2xl font-bold">Get your work done from home</p>
          <p className="mt-1 opacity-90">No need to go anywhere — just call or WhatsApp us, send your documents, and we'll complete your work online.</p>
        </div>
        <div className="mt-10 space-y-4">
          {rows.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Icon className="h-6 w-6" /></span>
              <div><p className="text-base text-muted-foreground">{label}</p><p className="text-lg font-bold">{value}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-8"><CallButtons /></div>
        <div className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <h2 className="font-display text-3xl font-bold">Send an enquiry</h2>
          <p className="mt-3 text-muted-foreground">Tell us what you need help with. Please do not include Aadhaar numbers, passwords or other sensitive document details.</p>
          {enquiry.data?.ok ? (
            <p role="status" className="mt-6 font-semibold text-primary">Your enquiry has been saved. Thank you for contacting Udhav Cyber Cafe.</p>
          ) : (
            <form className="mt-6 space-y-5" onSubmit={(event) => {
              event.preventDefault();
              if (enquiry.isPending) return;
              const form = new FormData(event.currentTarget);
              const parsed = enquirySchema.safeParse(Object.fromEntries(form));
              if (!parsed.success) {
                setValidationError(parsed.error.issues[0]?.message ?? "Check your details.");
                return;
              }
              setValidationError("");
              enquiry.mutate({ data: parsed.data });
            }}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block font-semibold">Your name<input name="name" required maxLength={100} autoComplete="name" className="mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 font-normal" /></label>
                <label className="block font-semibold">Phone number<input name="phone" type="tel" required minLength={7} maxLength={25} autoComplete="tel" className="mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 font-normal" /></label>
              </div>
              <label className="block font-semibold">Email address (optional)<input name="email" type="email" maxLength={255} autoComplete="email" className="mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 font-normal" /></label>
              <label className="block font-semibold">Service needed<input name="service" required maxLength={150} placeholder="For example, PAN Card Correction" className="mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 font-normal" /></label>
              <label className="block font-semibold">Your message<textarea name="message" required maxLength={2000} rows={4} className="mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 font-normal" /></label>
              <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="trap" tabIndex={-1} autoComplete="off" maxLength={200} /></label></div>
              <p className="text-sm text-muted-foreground">Your contact details and message will be saved privately and shared with the cafe owner to handle your enquiry.</p>
              {(validationError || enquiry.isError || enquiry.data?.ok === false) && <p role="alert" className="font-semibold text-destructive">{validationError || "We couldn't save your enquiry. Please try again or contact us on WhatsApp."}</p>}
              <button type="submit" disabled={enquiry.isPending} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-60">{enquiry.isPending ? "Saving enquiry…" : "Send enquiry"}</button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
