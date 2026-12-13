"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Crown,
  Flag,
  Handshake,
  Mail,
  MessageSquare,
  Plus,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { Field, FormSuccess, isEmail } from "./FormField";

const FAQ = [
  [
    "Is allwebsites.design free to use?",
    "Yes. Browsing the archive and using the tools doesn’t need an account.",
  ],
  [
    "How are websites chosen?",
    "Editors pick sites from submissions and from their own browsing. Each one is reviewed by hand before it goes live.",
  ],
  [
    "Can I ask for my site to be removed or updated?",
    "Yes. Choose “Report a listing” in the form and tell us which page it is and what should change.",
  ],
  [
    "Can I use the screenshots?",
    "The screenshots belong to each site’s owner. Use them for reference; ask the owner before republishing them.",
  ],
] as const;

const REASONS = [
  "General question",
  "Featured spot",
  "Report a listing",
  "Partnership",
  "Press",
  "Bug on the site",
] as const;

type Values = { name: string; email: string; reason: string; message: string };

export default function ContactRevamp({
  topic = "",
  contactEmail,
}: {
  topic?: string;
  contactEmail: string;
}) {
  const [v, setV] = useState<Values>({
    name: "",
    email: "",
    reason: topic === "featured" ? "Featured spot" : "General question",
    message: "",
  });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const [sending, setSending] = useState(false);
  const [serverErr, setServerErr] = useState("");

  const set =
    (k: keyof Values) =>
    (e: { target: { value: string } }) =>
      setV({ ...v, [k]: e.target.value });

  function mailtoHref(values: Values) {
    const subject = `[AllWebsites.Design] ${values.reason} — ${values.name}`;
    const body = [
      `Reason: ${values.reason}`,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
    ].join("\n");
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!v.name.trim()) er.name = "Tell us your name";
    if (!isEmail(v.email)) er.email = "Enter an email we can reply to";
    if (v.message.trim().length < 10) er.message = "Add a few more words so we can help";
    setErrs(er);
    setServerErr("");
    if (Object.keys(er).length > 0) {
      document.getElementById(`c-${Object.keys(er)[0]}`)?.focus();
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const company = String(new FormData(form).get("company") ?? "");

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          reason: v.reason,
          message: v.message,
          company,
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };
      if (!response.ok) {
        setServerErr(result.error ?? "Something went wrong. Please try again.");
        return;
      }
      if (result.delivered) {
        setDone(true);
        return;
      }
      window.location.href = mailtoHref(v);
      setDone(true);
    } catch {
      window.location.href = mailtoHref(v);
      setDone(true);
    } finally {
      setSending(false);
    }
  }

  const topics: {
    Icon: typeof Plus;
    title: string;
    body: string;
    href?: string;
    cta?: string;
    reason?: string;
  }[] = [
    {
      Icon: Plus,
      title: "Submit a website",
      body: "Use the submission form so it goes straight into the review queue.",
      href: "/submit",
      cta: "Open the form",
    },
    {
      Icon: Flag,
      title: "Report a listing",
      body: "Wrong category, outdated screenshot or a site that should come down.",
      reason: "Report a listing",
    },
    {
      Icon: Crown,
      title: "Featured spots",
      body: "Book one of the nine featured spots on the homepage for next month.",
      reason: "Featured spot",
    },
    {
      Icon: Handshake,
      title: "Partnerships",
      body: "Sponsorships, tool integrations and press.",
      reason: "Partnership",
    },
  ];

  return (
    <>
      <div className="wrap contact-topics">
        {topics.map(({ Icon, title, body, href, cta, reason }, i) => (
          <Reveal key={title} delay={i * 60}>
            <div className="topic">
              <span className="topic-ic">
                <Icon size={20} aria-hidden />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
              {href ? (
                <Link href={href} className="text-link">
                  {cta}
                </Link>
              ) : (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setV({ ...v, reason: reason ?? v.reason });
                    document.getElementById("c-name")?.focus();
                  }}
                >
                  Use the form below
                </button>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="wrap form-layout">
        <div className="form-card">
          {done ? (
            <FormSuccess
              title="Message sent"
              body={`Thanks, ${v.name.split(" ")[0]}. We’ll reply to ${v.email}.`}
              onReset={() => {
                setDone(false);
                setV({ ...v, message: "" });
              }}
              cta={
                <Link href="/" className="btn btn-blue">
                  Back to home
                </Link>
              }
            />
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="form-title">
                <MessageSquare size={20} aria-hidden /> Send us a message
              </h2>
              <div className="field-row">
                <Field id="c-name" label="Name" error={errs.name}>
                  <input
                    id="c-name"
                    value={v.name}
                    onChange={set("name")}
                    autoComplete="name"
                    aria-invalid={!!errs.name}
                  />
                </Field>
                <Field id="c-email" label="Email" error={errs.email}>
                  <div className="input-ic">
                    <Mail size={16} aria-hidden />
                    <input
                      id="c-email"
                      type="email"
                      value={v.email}
                      onChange={set("email")}
                      autoComplete="email"
                      aria-invalid={!!errs.email}
                    />
                  </div>
                </Field>
              </div>
              <Field id="c-reason" label="What’s it about?">
                <div className="select">
                  <select id="c-reason" value={v.reason} onChange={set("reason")}>
                    {REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden />
                </div>
              </Field>
              <Field id="c-message" label="Message" error={errs.message}>
                <textarea
                  id="c-message"
                  rows={6}
                  value={v.message}
                  onChange={set("message")}
                  aria-invalid={!!errs.message}
                />
              </Field>

              <div className="hp-field" aria-hidden>
                <label>
                  Company
                  <input name="company" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {serverErr && (
                <p className="err" role="alert">
                  {serverErr}
                </p>
              )}

              <button className="btn btn-blue btn-lg" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>

        <aside className="form-side">
          <Reveal className="panel">
            <h2>Common questions</h2>
            <div className="faq">
              {FAQ.map(([q, a], i) => (
                <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    {q}
                    <ChevronDown size={18} aria-hidden />
                  </button>
                  {open === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
