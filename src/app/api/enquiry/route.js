import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquiryToText, normaliseEnquiry, validateEnquiry } from "@/lib/validation";

/**
 * Project enquiry endpoint.
 *
 * Delivery uses Gmail SMTP with a Google App Password (via nodemailer).
 * Configure (server-side only — never NEXT_PUBLIC_):
 *   GMAIL_USER          the Gmail address that sends (e.g. you@gmail.com)
 *   GMAIL_APP_PASSWORD  16-character Google App Password (spaces are fine)
 *   CONTACT_TO_EMAIL    optional — where enquiries go (defaults to GMAIL_USER)
 * If they're missing we return 503 / NOT_CONFIGURED and the form offers an
 * email-draft fallback — we never claim a message was sent when it wasn't.
 *
 * Spam protection: hidden honeypot field, minimum fill time, payload size cap
 * and a best-effort per-IP rate limit.
 */

export const runtime = "nodejs";

const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 16_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map(); // ip -> timestamps (per server instance; best effort)

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > RATE_MAX;
}

const json = (body, status = 200) => NextResponse.json(body, { status });

/** Reused between requests on a warm serverless instance. */
let transporter;
function getTransporter(user, pass) {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transporter;
}

/** Keep header values on a single line. */
const oneLine = (v) => String(v).replace(/[\r\n]+/g, " ").trim();

export async function POST(request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "TOO_LARGE", message: "Message is too long." }, 413);

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "BAD_REQUEST", message: "Invalid request." }, 400);
  }

  // Honeypot: real users never see or fill this field. Pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const started = Number(body.startedAt);
  if (!Number.isFinite(started) || Date.now() - started < MIN_FILL_MS) {
    return json({ ok: false, code: "TOO_FAST", message: "That was quick! Please review your details and submit again." }, 400);
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, code: "RATE_LIMITED", message: "Too many enquiries in a short time. Please try again later." }, 429);
  }

  const data = normaliseEnquiry(body);
  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) {
    return json({ ok: false, code: "INVALID", message: "Please check the highlighted fields.", errors }, 422);
  }

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, ""); // Google shows it as "abcd efgh ijkl mnop"
  const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
  if (!user || !pass) {
    return json(
      { ok: false, code: "NOT_CONFIGURED", message: "Online delivery isn't set up yet. Please send your enquiry by email instead." },
      503
    );
  }

  try {
    await getTransporter(user, pass).sendMail({
      from: { name: "Portfolio Enquiry", address: user }, // Gmail requires sending as the authenticated account
      to,
      replyTo: { name: oneLine(data.name), address: data.email }, // hit Reply to answer the visitor directly
      subject: oneLine(`New project enquiry: ${data.projectType} — ${data.name}`),
      text: enquiryToText(data), // plain text only — visitor content is never rendered as HTML
    });
  } catch (err) {
    // Log the category only — never the credentials or the visitor's message.
    console.error("[enquiry] Gmail delivery failed:", err?.code || err?.name || "unknown error");
    return json({ ok: false, code: "SEND_FAILED", message: "Your message couldn't be delivered right now." }, 502);
  }

  return json({ ok: true });
}
