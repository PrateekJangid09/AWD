import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { CONTACT_EMAIL } from "@/lib/seo";

export const runtime = "nodejs";

type Payload = {
  url?: string;
  name?: string;
  email?: string;
  category?: string;
  desc?: string;
  maker?: string;
  own?: boolean;
  // Honeypot
  company?: string;
};

const MAX = {
  url: 300,
  name: 120,
  email: 160,
  category: 80,
  desc: 140,
  maker: 120,
};

function clean(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function looksLikeEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function looksLikeUrl(value: string) {
  return /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(value.trim());
}

export async function POST(request: Request) {
  const limited = rateLimit(`submit:${clientKey(request)}`, { limit: 5 });
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (clean(body.company, 50)) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  const url = clean(body.url, MAX.url);
  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const category = clean(body.category, MAX.category);
  const desc = clean(body.desc, MAX.desc);
  const maker = clean(body.maker, MAX.maker);
  const own = Boolean(body.own);

  if (!looksLikeUrl(url) || !name || !looksLikeEmail(email) || !category || !own) {
    return NextResponse.json(
      { error: "URL, name, email, category and ownership confirmation are required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    return NextResponse.json({ ok: true, delivered: false, fallback: "mailto" });
  }

  const subject = `[AllWebsites.Design] Submission — ${name}`;
  const text = [
    `Reason: Submission`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${url}`,
    `Category: ${category}`,
    maker ? `Maker: ${maker}` : null,
    desc ? `Description: ${desc}` : null,
    `Permission confirmed: yes`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject,
        text,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ ok: true, delivered: false, fallback: "mailto" });
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json({ ok: true, delivered: false, fallback: "mailto" });
  }
}
