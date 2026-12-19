import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Eye, Hand, Link2, Mail, MessageSquare, Plus, Sparkles, Flag, Handshake, Crown } from "lucide-react";
import { BUCKETS } from "../lib";
import { EASE, Link, Reveal, SkyBand } from "../ui";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isUrl = (v: string) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim());

function Field({ id, label, hint, error, children, optional }: {
  id: string; label: string; hint?: string; error?: string; children: ReactNode; optional?: boolean;
}) {
  return (
    <div className={`field ${error ? "has-err" : ""}`}>
      <label htmlFor={id}>{label}{optional && <span className="opt">Optional</span>}</label>
      {children}
      {error ? <p className="err" id={`${id}-err`} role="alert">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
}

function Success({ title, body, onReset, cta }: { title: string; body: string; onReset: () => void; cta: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className="success" initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}>
      <motion.span className="success-ic" initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}>
        <Check size={30} strokeWidth={2.6} />
      </motion.span>
      <h2>{title}</h2>
      <p>{body}</p>
      <div className="success-row">{cta}<button className="btn btn-out" onClick={onReset}>Send another</button></div>
    </motion.div>
  );
}

/* ---------------- submit ---------------- */

export function SubmitPage({ initialUrl = "" }: { initialUrl?: string }) {
  const [v, setV] = useState({ url: initialUrl, name: "", email: "", category: "", desc: "", maker: "", own: false });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!isUrl(v.url)) er.url = "Enter the full address, like https://yourwebsite.com";
    if (!v.name.trim()) er.name = "Add the website or product name";
    if (!isEmail(v.email)) er.email = "Enter an email we can reply to";
    if (!v.category) er.category = "Pick the closest category";
    if (!v.own) er.own = "Please confirm you can submit this site";
    setErrs(er);
    if (Object.keys(er).length === 0) setDone(true);
    else document.getElementById(`s-${Object.keys(er)[0]}`)?.focus();
  };

  return (
    <>
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Submit your website" }]} title="Submit your website"
        sub="Send us a site you designed, built or love. Every submission is reviewed by a person." />
      <div className="wrap form-layout">
        <div className="form-card">
          <AnimatePresence mode="wait">
            {done ? (
              <Success key="ok" title="Thanks, we’ve got it"
                body={`We’ll review ${v.name || "your site"} and email ${v.email} if it’s added to the archive.`}
                onReset={() => { setDone(false); setV({ url: "", name: "", email: v.email, category: "", desc: "", maker: "", own: false }); }}
                cta={<Link to="/#archive" className="btn btn-blue">Browse the archive</Link>} />
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                <h2 className="form-title">Website details</h2>
                <Field id="s-url" label="Website URL" error={errs.url}>
                  <div className="input-ic"><Link2 size={16} aria-hidden /><input id="s-url" value={v.url} onChange={set("url")} placeholder="https://yourwebsite.com" inputMode="url" autoComplete="url" aria-invalid={!!errs.url} /></div>
                </Field>
                <div className="field-row">
                  <Field id="s-name" label="Website name" error={errs.name}>
                    <input id="s-name" value={v.name} onChange={set("name")} placeholder="Acme" aria-invalid={!!errs.name} />
                  </Field>
                  <Field id="s-category" label="Category" error={errs.category}>
                    <div className="select">
                      <select id="s-category" value={v.category} onChange={set("category")} aria-invalid={!!errs.category}>
                        <option value="">Choose one</option>
                        {BUCKETS.map((b) => <option key={b}>{b}</option>)}
                        <option>Other</option>
                      </select>
                      <ChevronDown size={16} aria-hidden />
                    </div>
                  </Field>
                </div>
                <Field id="s-desc" label="One-line description" optional hint={`${v.desc.length}/140 · What the product does, in plain words.`}>
                  <textarea id="s-desc" rows={3} maxLength={140} value={v.desc} onChange={set("desc")} placeholder="Note-taking app for research teams" />
                </Field>
                <h2 className="form-title">About you</h2>
                <div className="field-row">
                  <Field id="s-email" label="Your email" error={errs.email}>
                    <input id="s-email" type="email" value={v.email} onChange={set("email")} placeholder="you@studio.com" autoComplete="email" aria-invalid={!!errs.email} />
                  </Field>
                  <Field id="s-maker" label="Designed or built by" optional>
                    <input id="s-maker" value={v.maker} onChange={set("maker")} placeholder="Studio or person" />
                  </Field>
                </div>
                <label className={`check ${errs.own ? "has-err" : ""}`}>
                  <input id="s-own" type="checkbox" checked={v.own} onChange={(e) => setV({ ...v, own: e.target.checked })} />
                  <span className="box"><Check size={14} strokeWidth={3} /></span>
                  <span>I made this site, work on it, or have permission to submit it.</span>
                </label>
                {errs.own && <p className="err" role="alert">{errs.own}</p>}
                <button className="btn btn-blue btn-lg" type="submit">Submit website</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className="form-side">
          <Reveal className="panel">
            <h2>What we look for</h2>
            <ul className="ticks">
              <li><Eye size={18} /><span><b>A clear first screen.</b> Visitors can tell what the product is without scrolling.</span></li>
              <li><Sparkles size={18} /><span><b>Its own look.</b> Type, color and layout choices that weren’t taken straight from a template.</span></li>
              <li><Hand size={18} /><span><b>It works.</b> Loads fast, reads well on a phone, no broken links on the homepage.</span></li>
              <li><Check size={18} /><span><b>It’s live.</b> A public site, not a staging link or a mockup.</span></li>
            </ul>
          </Reveal>
          <Reveal className="panel" delay={0.08}>
            <h2>What happens next</h2>
            <ol className="steps">
              <li><b>1</b><span>We take full-page screenshots and pull the color palette.</span></li>
              <li><b>2</b><span>An editor reviews the site and picks its category.</span></li>
              <li><b>3</b><span>If it’s added, you get an email with the link to its page.</span></li>
            </ol>
          </Reveal>
        </aside>
      </div>
    </>
  );
}

/* ---------------- contact ---------------- */

const FAQ = [
  ["Is allwebsites.design free to use?", "Yes. Browsing the archive and using the tools doesn’t need an account."],
  ["How are websites chosen?", "Editors pick sites from submissions and from their own browsing. Each one is reviewed by hand before it goes live."],
  ["Can I ask for my site to be removed or updated?", "Yes. Choose “Report a listing” in the form and tell us which page it is and what should change."],
  ["Can I use the screenshots?", "The screenshots belong to each site’s owner. Use them for reference; ask the owner before republishing them."],
];

export function ContactPage({ topic = "" }: { topic?: string }) {
  const [v, setV] = useState({ name: "", email: "", reason: topic === "featured" ? "Featured spot" : "General question", message: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!v.name.trim()) er.name = "Tell us your name";
    if (!isEmail(v.email)) er.email = "Enter an email we can reply to";
    if (v.message.trim().length < 10) er.message = "Add a few more words so we can help";
    setErrs(er);
    if (Object.keys(er).length === 0) setDone(true);
    else document.getElementById(`c-${Object.keys(er)[0]}`)?.focus();
  };

  const topics = [
    { Icon: Plus, title: "Submit a website", body: "Use the submission form so it goes straight into the review queue.", to: "/submit", cta: "Open the form" },
    { Icon: Flag, title: "Report a listing", body: "Wrong category, outdated screenshot or a site that should come down.", reason: "Report a listing" },
    { Icon: Crown, title: "Featured spots", body: "Book one of the nine featured spots on the homepage for next month.", reason: "Featured spot" },
    { Icon: Handshake, title: "Partnerships", body: "Sponsorships, tool integrations and press.", reason: "Partnership" },
  ];

  return (
    <>
      <SkyBand crumbs={[{ label: "Home", to: "/" }, { label: "Contact us" }]} title="Contact us"
        sub={topic === "featured" ? "Tell us which site you’d like featured and which month. We’ll reply with availability and pricing." : "Questions, corrections, partnerships. Send a note and a person will read it."} />
      <div className="wrap contact-topics">
        {topics.map(({ Icon, title, body, to, cta, reason }, i) => (
          <Reveal key={title} delay={i * 0.06}>
            <div className="topic">
              <span className="topic-ic"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{body}</p>
              {to ? <Link to={to} className="text-link">{cta}</Link>
                : <button className="text-link" onClick={() => { setV({ ...v, reason: reason! }); document.getElementById("c-name")?.focus(); }}>Use the form below</button>}
            </div>
          </Reveal>
        ))}
      </div>
      <div className="wrap form-layout">
        <div className="form-card">
          <AnimatePresence mode="wait">
            {done ? (
              <Success key="ok" title="Message sent" body={`Thanks, ${v.name.split(" ")[0]}. We’ll reply to ${v.email}.`}
                onReset={() => { setDone(false); setV({ ...v, message: "" }); }}
                cta={<Link to="/" className="btn btn-blue">Back to home</Link>} />
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                <h2 className="form-title"><MessageSquare size={20} /> Send us a message</h2>
                <div className="field-row">
                  <Field id="c-name" label="Name" error={errs.name}>
                    <input id="c-name" value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errs.name} />
                  </Field>
                  <Field id="c-email" label="Email" error={errs.email}>
                    <div className="input-ic"><Mail size={16} aria-hidden /><input id="c-email" type="email" value={v.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errs.email} /></div>
                  </Field>
                </div>
                <Field id="c-reason" label="What’s it about?">
                  <div className="select">
                    <select id="c-reason" value={v.reason} onChange={set("reason")}>
                      {["General question", "Featured spot", "Report a listing", "Partnership", "Press", "Bug on the site"].map((r) => <option key={r}>{r}</option>)}
                    </select>
                    <ChevronDown size={16} aria-hidden />
                  </div>
                </Field>
                <Field id="c-message" label="Message" error={errs.message}>
                  <textarea id="c-message" rows={6} value={v.message} onChange={set("message")} aria-invalid={!!errs.message} />
                </Field>
                <button className="btn btn-blue btn-lg" type="submit">Send message</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
        <aside className="form-side">
          <Reveal className="panel">
            <h2>Common questions</h2>
            <div className="faq">
              {FAQ.map(([q, a], i) => (
                <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
                  <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                    {q}<ChevronDown size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }} style={{ overflow: "hidden" }}>
                        <p>{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
