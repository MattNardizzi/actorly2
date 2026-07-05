"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines } from "@/components/cinematic/Reveal";
import MagneticButton from "@/components/cinematic/MagneticButton";
import Reel from "@/components/cinematic/Reel";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import { EASE } from "@/lib/motion";
import { SITE } from "@/lib/content";

/* — The subjects a message can arrive under — routes the enquiry like a slate — */
const SUBJECTS = [
  "General enquiry",
  "Actor support",
  "Casting directors",
  "Agents & representation",
  "Press & partnerships",
] as const;

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const EMPTY: FormState = { name: "", email: "", subject: SUBJECTS[0], message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState(false);

  const missing =
    form.name.trim() === "" ||
    form.email.trim() === "" ||
    form.message.trim() === "";

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = () => {
    if (missing) {
      setTouched(true);
      return;
    }
    // No backend — the register is not yet live. Show the received state.
    setSent(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit();
  };

  const reset = () => {
    setForm(EMPTY);
    setTouched(false);
    setSent(false);
  };

  return (
    <>
      <PageHeader
        scene="SCENE 09 — CONTACT"
        kicker="Contact"
        titleLines={["Let’s talk", "casting."]}
        lead="A register this size begins with a conversation. Tell us who you are and what you’re building — we read every message that lands on the slate."
        meta={[
          { k: "Studio", v: "Dublin" },
          { k: "Reply", v: "1 day" },
          { k: "Channel", v: "Email" },
          { k: "Hours", v: "Mon–Fri" },
        ]}
      />

      {/* — The exchange: form + side column — */}
      <section className="shell grid gap-x-16 gap-y-20 border-t border-line py-24 md:py-32 lg:grid-cols-12">
        {/* ——— (b) The film-slate form / received state ——— */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="label">Take one — your message</p>
          </Reveal>

          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="received"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.9, ease: EASE.film }}
                className="mt-10"
              >
                <div className="flex items-center gap-3">
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: EASE.film, delay: 0.1 }}
                    className="inline-block h-2.5 w-2.5 rounded-full bg-signal"
                    aria-hidden
                  />
                  <span className="label !text-signal">Rec — received</span>
                </div>

                <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                  <MaskLines lines={["Message received."]} lineClassName="block" />
                </h2>

                <p className="mt-6 max-w-[46ch] text-lead text-graphite">
                  Thank you, {form.name.trim().split(" ")[0] || "friend"}. Your note is on the
                  cutting-room desk — expect a reply from{" "}
                  <span className="text-ink">{SITE.email}</span> within one working day.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <MagneticButton onClick={reset} variant="outline">
                    Send another
                  </MagneticButton>
                  <Link
                    href="/"
                    data-cursor
                    className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
                  >
                    Back to the register
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.9, ease: EASE.film }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-10 space-y-10"
              >
                <SlateField
                  label="01 — Name"
                  htmlFor="name"
                  invalid={touched && form.name.trim() === ""}
                >
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    data-cursor
                    className="w-full bg-transparent pb-3 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none tracking-tight text-ink outline-none placeholder:text-mist"
                  />
                </SlateField>

                <SlateField
                  label="02 — Email"
                  htmlFor="email"
                  invalid={touched && form.email.trim() === ""}
                >
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@studio.ie"
                    autoComplete="email"
                    required
                    data-cursor
                    className="w-full bg-transparent pb-3 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none tracking-tight text-ink outline-none placeholder:text-mist"
                  />
                </SlateField>

                <SlateField label="03 — Subject" htmlFor="subject">
                  <div className="relative">
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={set("subject")}
                      data-cursor
                      className="w-full appearance-none bg-transparent pb-3 pr-8 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none tracking-tight text-ink outline-none"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-3.5 right-0 text-ash transition-transform"
                    >
                      &#9662;
                    </span>
                  </div>
                </SlateField>

                <SlateField
                  label="04 — Message"
                  htmlFor="message"
                  invalid={touched && form.message.trim() === ""}
                >
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Tell us about the role, the register, or the idea."
                    rows={4}
                    required
                    data-cursor
                    className="w-full resize-none bg-transparent pb-3 text-lead leading-snug text-ink outline-none placeholder:text-mist"
                  />
                </SlateField>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <MagneticButton onClick={submit} variant="solid">
                    Send message
                  </MagneticButton>
                  <AnimatePresence>
                    {touched && missing && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="label !text-signal"
                      >
                        Name, email &amp; message required
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                {/* Hidden real submit so Enter + button both post through the form */}
                <button type="submit" className="sr-only" aria-hidden tabIndex={-1}>
                  Submit
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* ——— (c) Side column: coordinates + quick links ——— */}
        <aside className="lg:col-span-5 lg:pl-10">
          <div className="lg:sticky lg:top-28">
            {/* — Cinematic anchor: a running reel over a hairline film-frame motif — */}
            <Reveal>
              <div className="mb-12 flex items-center gap-5 border-b border-line pb-10">
                <span className="relative shrink-0 text-ink" aria-hidden>
                  <Reel size={72} duration={11} stroke="currentColor" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="label">Reel rolling</p>
                  <p className="mt-2 max-w-[22ch] text-[0.92rem] leading-snug text-graphite">
                    Every message lands on the slate. We read the register by hand.
                  </p>
                  {/* tiny film-frame strip — three empty gate frames */}
                  <div className="mt-4 flex gap-1.5" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-6 w-8 rounded-[2px] border border-line bg-paper-pure"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="label">The coordinates</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 border-t border-line">
              <ContactRow k="Email" href={`mailto:${SITE.email}`} v={SITE.email} />
              <ContactRow k="Region" v={`${SITE.region} · ${SITE.established.replace("EST. ", "")}`} />
              <ContactRow
                k="Response"
                v="Within one working day, Monday to Friday."
              />
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-14">
                <p className="label">Or head straight in</p>
                <div className="mt-6 space-y-px">
                  <QuickLink
                    href="/join?role=actor"
                    title="Join as an actor"
                    note="Build your register entry and get approved."
                  />
                  <QuickLink
                    href="/join?role=casting"
                    title="Join as a casting director"
                    note="Search the register and post your job — free."
                  />
                  <QuickLink
                    href="/pricing"
                    title="See pricing"
                    note="Membership, Instacast, and what casting costs."
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </aside>
      </section>

      {/* — Film-strip divider running into the closing band — */}
      <FilmStripBand label="Now Casting · Dublin" speed={68} />

      {/* — (d) Closing CTA band — */}
      <section className="bg-ink text-paper">
        <div className="shell flex flex-col items-start gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <div>
            <Reveal>
              <p className="label !text-paper/50">Fade to the register</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                Don&rsquo;t wait for the reply to begin.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[42ch] text-lead text-paper/60">
                {SITE.descriptor}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <MagneticButton
              href="/join?role=actor"
              className="!bg-paper !text-ink hover:!bg-signal hover:!text-paper"
            >
              Create your entry
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------- local section pieces ---------- */

/**
 * An underlined "film-slate" field: mono caption sitting above a single hairline,
 * the input rising off the rule. The rule reddens on invalid, inks on focus.
 */
function SlateField({
  label,
  htmlFor,
  invalid,
  children,
}: {
  label: string;
  htmlFor: string;
  invalid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="group">
      <label htmlFor={htmlFor} className="label block">
        {label}
      </label>
      <div className="relative mt-4">
        {children}
        {/* Base hairline */}
        <span
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-px ${invalid ? "bg-signal/50" : "bg-line"}`}
        />
        {/* Focus/hover rule that draws in from the left */}
        <span
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-500 group-focus-within:scale-x-100 ${
            invalid ? "!bg-signal" : ""
          }`}
          style={{ transitionTimingFunction: "var(--ease-film)" }}
        />
      </div>
    </div>
  );
}

function ContactRow({ k, v, href }: { k: string; v: string; href?: string }) {
  const value = href ? (
    <a
      href={href}
      data-cursor
      className="text-ink underline-offset-4 transition-colors duration-300 hover:text-signal hover:underline"
    >
      {v}
    </a>
  ) : (
    <span className="text-graphite">{v}</span>
  );

  return (
    <div className="grid grid-cols-[6rem_1fr] gap-6 border-b border-line py-5">
      <span className="label pt-0.5">{k}</span>
      <span className="text-[0.98rem] leading-snug">{value}</span>
    </div>
  );
}

function QuickLink({ href, title, note }: { href: string; title: string; note: string }) {
  return (
    <Link
      href={href}
      data-cursor
      className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-line py-5 transition-colors last:border-b hover:bg-paper-pure"
    >
      <span>
        <span className="block text-[1.05rem] font-medium tracking-tight text-ink">{title}</span>
        <span className="mt-1 block text-[0.9rem] text-graphite">{note}</span>
      </span>
      <span className="text-ash transition-transform duration-300 group-hover:translate-x-1 group-hover:text-signal">
        &rarr;
      </span>
    </Link>
  );
}
