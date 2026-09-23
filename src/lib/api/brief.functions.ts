import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Project brief submitted from /contact. Delivered by email through Resend
// when RESEND_API_KEY is set (server env); otherwise logged on the server so
// nothing is silently lost during development.

export const briefSchema = z.object({
  services: z.array(z.string()).min(1),
  stage: z.string().min(1),
  brief: z.string().min(10).max(2000),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  source: z.string().optional(),
  consent: z.literal(true),
});

export type Brief = z.infer<typeof briefSchema>;

export const submitBrief = createServerFn({ method: "POST" })
  .validator(briefSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.BRIEF_TO_EMAIL ?? "info@confidous.co.in";
    const from = process.env.BRIEF_FROM_EMAIL ?? "Confidous Website <onboarding@resend.dev>";

    const lines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "—"}`,
      `Company: ${data.company || "—"}`,
      `Services: ${data.services.join(", ")}`,
      `Stage: ${data.stage}`,
      `Budget: ${data.budget || "—"}`,
      `Timeline: ${data.timeline || "—"}`,
      `Heard about us: ${data.source || "—"}`,
      "",
      "Brief:",
      data.brief,
    ].join("\n");

    if (!apiKey) {
      console.log("[brief] RESEND_API_KEY not set — brief logged only:\n" + lines);
      return { ok: true, delivered: false };
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New project brief from ${data.name}${data.company ? ` (${data.company})` : ""}`,
        text: lines,
      }),
    });

    if (!res.ok) {
      console.error("[brief] Resend error", res.status, await res.text());
      return { ok: false, delivered: false };
    }
    return { ok: true, delivered: true };
  });
