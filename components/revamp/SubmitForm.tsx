"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, ChevronDown, Eye, Hand, Link2, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CATEGORIES } from "@/lib/catalog";
import { Field, FormSuccess, isEmail, isUrl } from "./FormField";

type Values = {
  url: string;
  name: string;
  email: string;
  category: string;
  desc: string;
  maker: string;
  own: boolean;
};

export default function SubmitForm({
  initialUrl = "",
  contactEmail,
}: {
  initialUrl?: string;
  contactEmail: string;
}) {
  const [v, setV] = useState<Values>({
    url: initialUrl,
    name: "",
    email: "",
    category: "",
    desc: "",
    maker: "",
    own: false,
  });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverErr, setServerErr] = useState("");

  const set =
    (k: keyof Values) =>
    (e: { target: { value: string } }) =>
      setV({ ...v, [k]: e.target.value });

  function mailtoHref(values: Values) {
    const subject = `[AllWebsites.Design] Submission — ${values.name}`;
    const body = [
      `Reason: Submission`,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Website: ${values.url}`,
      `Category: ${values.category}`,
      values.maker ? `Maker: ${values.maker}` : null,
      values.desc ? `Description: ${values.desc}` : null,
      `Permission confirmed: yes`,
    ]
      .filter((line) => line !== null)
      .join("\n");
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!isUrl(v.url)) er.url = "Enter the full address, like https://yourwebsite.com";
    if (!v.name.trim()) er.name = "Add the website or product name";
    if (!isEmail(v.email)) er.email = "Enter an email we can reply to";
    if (!v.category) er.category = "Pick the closest category";
    if (!v.own) er.own = "Please confirm you can submit this site";
    setErrs(er);
    setServerErr("");
    if (Object.keys(er).length > 0) {
      document.getElementById(`s-${Object.keys(er)[0]}`)?.focus();
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const company = String(new FormData(form).get("company") ?? "");

    setSending(true);
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, company }),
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

  return (
    <div className="wrap form-layout">
      <div className="form-card">
        {done ? (
          <FormSuccess
            title="Thanks, we’ve got it"
            body={`We’ll review ${v.name || "your site"} and email ${v.email} if it’s added to the archive.`}
            onReset={() => {
              setDone(false);
              setV({
                url: "",
                name: "",
                email: v.email,
                category: "",
                desc: "",
                maker: "",
                own: false,
              });
            }}
            cta={
              <Link href="/archive" className="btn btn-blue">
                Browse the archive
              </Link>
            }
          />
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 className="form-title">Website details</h2>
            <Field id="s-url" label="Website URL" error={errs.url}>
              <div className="input-ic">
                <Link2 size={16} aria-hidden />
                <input
                  id="s-url"
                  value={v.url}
                  onChange={set("url")}
                  placeholder="https://yourwebsite.com"
                  inputMode="url"
                  autoComplete="url"
                  aria-invalid={!!errs.url}
                />
              </div>
            </Field>
            <div className="field-row">
              <Field id="s-name" label="Website name" error={errs.name}>
                <input
                  id="s-name"
                  value={v.name}
                  onChange={set("name")}
                  placeholder="Acme"
                  aria-invalid={!!errs.name}
                />
              </Field>
              <Field id="s-category" label="Category" error={errs.category}>
                <div className="select">
                  <select
                    id="s-category"
                    value={v.category}
                    onChange={set("category")}
                    aria-invalid={!!errs.category}
                  >
                    <option value="">Choose one</option>
                    {CATEGORIES.filter((c) => c.slug !== "other").map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown size={16} aria-hidden />
                </div>
              </Field>
            </div>
            <Field
              id="s-desc"
              label="One-line description"
              optional
              hint={`${v.desc.length}/140 · What the product does, in plain words.`}
            >
              <textarea
                id="s-desc"
                rows={3}
                maxLength={140}
                value={v.desc}
                onChange={set("desc")}
                placeholder="Note-taking app for research teams"
              />
            </Field>

            <h2 className="form-title">About you</h2>
            <div className="field-row">
              <Field id="s-email" label="Your email" error={errs.email}>
                <input
                  id="s-email"
                  type="email"
                  value={v.email}
                  onChange={set("email")}
                  placeholder="you@studio.com"
                  autoComplete="email"
                  aria-invalid={!!errs.email}
                />
              </Field>
              <Field id="s-maker" label="Designed or built by" optional>
                <input
                  id="s-maker"
                  value={v.maker}
                  onChange={set("maker")}
                  placeholder="Studio or person"
                />
              </Field>
            </div>

            <label className={`check ${errs.own ? "has-err" : ""}`}>
              <input
                id="s-own"
                type="checkbox"
                checked={v.own}
                onChange={(e) => setV({ ...v, own: e.target.checked })}
              />
              <span className="box">
                <Check size={14} strokeWidth={3} />
              </span>
              <span>I made this site, work on it, or have permission to submit it.</span>
            </label>
            {errs.own && (
              <p className="err" role="alert">
                {errs.own}
              </p>
            )}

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
              {sending ? "Sending…" : "Submit website"}
            </button>
          </form>
        )}
      </div>

      <aside className="form-side">
        <Reveal className="panel">
          <h2>What we look for</h2>
          <ul className="ticks">
            <li>
              <Eye size={18} aria-hidden />
              <span>
                <b>A clear first screen.</b> Visitors can tell what the product is without scrolling.
              </span>
            </li>
            <li>
              <Sparkles size={18} aria-hidden />
              <span>
                <b>Its own look.</b> Type, color and layout choices that weren’t taken straight from a
                template.
              </span>
            </li>
            <li>
              <Hand size={18} aria-hidden />
              <span>
                <b>It works.</b> Loads fast, reads well on a phone, no broken links on the homepage.
              </span>
            </li>
            <li>
              <Check size={18} aria-hidden />
              <span>
                <b>It’s live.</b> A public site, not a staging link or a mockup.
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal className="panel" delay={80}>
          <h2>What happens next</h2>
          <ol className="steps">
            <li>
              <b>1</b>
              <span>We take full-page screenshots and pull the color palette.</span>
            </li>
            <li>
              <b>2</b>
              <span>An editor reviews the site and picks its category.</span>
            </li>
            <li>
              <b>3</b>
              <span>If it’s added, you get an email with the link to its page.</span>
            </li>
          </ol>
        </Reveal>
      </aside>
    </div>
  );
}
