import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({ id, ...data });
    if (error) return { ok: false };
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner({
        subject: "New customer enquiry — Udhav Cyber Cafe",
        text: `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "Not provided"}\nService: ${data.service}\n\n${data.message}`,
        ...(data.email ? { replyTo: data.email } : {}),
      }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `cafe-enquiry-${id}` });
    }
    return { ok: true };
  });