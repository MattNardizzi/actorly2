"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines } from "@/components/cinematic/Reveal";
import Reel from "@/components/cinematic/Reel";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import { EASE, inView } from "@/lib/motion";
import { AGENT_CATEGORIES, SITE } from "@/lib/content";

/* ---------------------------------------------------------------------------
   SCENE 05 — REPRESENTATION  ·  /agents
   The agent directory + how casting reaches agents (copy → BCC from your own
   inbox). Stark white, one signal-red accent, silent-film metadata register.
   Single-file page: all bespoke pieces inlined below.
   --------------------------------------------------------------------------- */

/* Illustrative BCC lists per category — placeholder addresses, editorially
   phrased. These stand in for the real directory the platform maintains. */
type AgentEntry = { house: string; email: string };

const AGENT_LISTS: Record<string, AgentEntry[]> = {
  "Adult Actor Agents": [
    { house: "The Lir Agency", email: "casting@lir-agency.ie" },
    { house: "Grafton Talent", email: "submissions@graftontalent.ie" },
    { house: "Merrion Represents", email: "bookings@merrionrepresents.ie" },
    { house: "Liffey & Co.", email: "casting@liffeyco.ie" },
    { house: "Quay House Talent", email: "hello@quayhousetalent.ie" },
  ],
  "Child Actor Agents": [
    { house: "Firstlight Young Talent", email: "guardians@firstlightyt.ie" },
    { house: "The Nursery Agency", email: "casting@nurseryagency.ie" },
    { house: "Bright Spark Kids", email: "bookings@brightsparkkids.ie" },
    { house: "Little Screen Talent", email: "care@littlescreentalent.ie" },
  ],
  "Model Agents": [
    { house: "Not Ordinary Models", email: "board@notordinary.ie" },
    { house: "Assembly Model Mgmt", email: "castings@assemblymm.ie" },
    { house: "Dublin Print Board", email: "print@dublinprintboard.ie" },
    { house: "Commercial Faces", email: "book@commercialfaces.ie" },
  ],
  "UK-Based Agents": [
    { house: "Thames Represents", email: "casting@thamesrepresents.co.uk" },
    { house: "Northern Talent Co.", email: "submissions@northerntalent.co.uk" },
    { house: "The Soho Agency", email: "bookings@sohoagency.co.uk" },
    { house: "Crosswater Casting", email: "hello@crosswatercasting.co.uk" },
  ],
};

export default function AgentsPage() {
  return (
    <>
      {/* (a) — Opener slate ---------------------------------------------- */}
      <PageHeader
        scene="SCENE 05 — REPRESENTATION"
        kicker="Agents"
        titleLines={["The agents,", "one clean list."]}
        lead="Ireland's representation, catalogued. Choose a category, copy the whole list, and BCC every agent from your own inbox — the job goes out under your name, not ours."
        meta={[
          { k: "Categories", v: "4" },
          { k: "The gesture", v: "1 copy" },
          { k: "Sent from", v: "Your inbox" },
          { k: "Linked flag", v: "Auto" },
        ]}
      />

      {/* (b) — The four categories --------------------------------------- */}
      <section className="shell border-t border-line py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label">A — The directory</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                <MaskLines lines={["Four", "categories.", "No clutter."]} lineClassName="block" />
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[38ch] text-lead text-graphite">
                Every representing house in {SITE.region}, sorted into the four lists a casting
                office actually reaches for.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="grid gap-px sm:grid-cols-2">
              {AGENT_CATEGORIES.map((cat, i) => (
                <Reveal key={cat.label} delay={i * 0.06}>
                  <li className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius)] border border-line bg-paper-pure p-7 transition-colors duration-500 hover:border-ink">
                    {/* spinning film-reel accent — sits behind, bleeds off the corner */}
                    <span
                      className="pointer-events-none absolute -right-8 -top-8 text-ink/[0.07] transition-colors duration-500 group-hover:text-signal/20"
                      aria-hidden
                    >
                      <Reel size={104} duration={12 + i * 2} reverse={i % 2 === 1} stroke="currentColor" />
                    </span>
                    <span
                      className="absolute right-6 top-6 font-mono text-[0.7rem] text-ash transition-colors group-hover:text-signal"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="relative">
                      <span className="label">Category</span>
                      <h3 className="mt-3 max-w-[16ch] font-display text-h3 leading-[1.02] tracking-tight">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="mt-10 max-w-[30ch] text-[0.95rem] text-graphite">{cat.note}</p>
                    <span
                      className="mt-8 flex items-center gap-2 text-[0.8rem] font-medium text-ink/70 transition-colors group-hover:text-ink"
                      aria-hidden
                    >
                      <span className="font-mono text-[0.72rem] tabular-nums">
                        {AGENT_LISTS[cat.label]?.length ?? 0} houses
                      </span>
                      <span className="h-px flex-1 bg-line transition-colors group-hover:bg-ink/25" />
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* film-strip divider — the register running through the gate ------- */}
      <FilmStripBand label="Represented · Ireland" speed={68} />

      {/* (c) — How casting reaches agents: the copy-list mock ------------- */}
      <section className="shell border-t border-line py-24 md:py-32">
        <div className="max-w-[52ch]">
          <Reveal>
            <p className="label">B — Reaching the agents</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
              Choose a category. Copy. BCC.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lead text-graphite">
              No middleman inbox, no forwarding chain. Actorly hands you the list and the wording —
              you press send. The submission arrives from you, addressed the way agents expect it.
            </p>
          </Reveal>
        </div>

        {/* three-beat rail */}
        <ol className="mt-14 grid gap-px border-t border-line sm:grid-cols-3">
          {[
            { n: "01", t: "Pick the category", d: "Adult, Child, Model or UK-based — the agents for that list appear instantly." },
            { n: "02", t: "Copy the BCC list", d: "One click lifts every address to your clipboard. A second box holds the job to paste." },
            { n: "03", t: "Send from your inbox", d: "Paste into BCC, paste the job body, hit send. It goes out under your own name." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <li className="border-t border-line py-6 pr-6 sm:border-t-0 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
                <span className="font-mono text-[0.72rem] text-ash">{s.n}</span>
                <h3 className="mt-3 text-[1.05rem] font-medium tracking-tight">{s.t}</h3>
                <p className="mt-1.5 max-w-[34ch] text-[0.92rem] text-graphite">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* the stylised copy-list UI mock */}
        <Reveal delay={0.1} className="mt-16">
          <CopyListMock />
        </Reveal>
      </section>

      {/* (d) — The linked-agent flag ------------------------------------- */}
      <section className="border-t border-line bg-ink text-paper">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label !text-paper/50">C — The linked-agent flag</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                <MaskLines lines={["Message the actor —", "the agent hears it too."]} lineClassName="block" />
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[42ch] text-lead text-paper/60">
                When an actor lists an agent on their register entry, any casting director who opens
                a message to that actor sees a quiet note: this also reaches their representation. No
                surprises, no going around anyone.
              </p>
            </Reveal>
          </div>

          {/* message-composer mock with the flag */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[var(--radius)] border border-paper/15 bg-paper/[0.03] p-5 sm:p-7">
                <div className="flex items-center justify-between border-b border-paper/12 pb-4">
                  <span className="label !text-paper/45">New message</span>
                  <span className="font-mono text-[0.7rem] text-paper/35">DRAFT · 00:00</span>
                </div>

                <dl className="mt-5 space-y-3 text-[0.9rem]">
                  <div className="flex gap-4">
                    <dt className="w-16 shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-paper/40">
                      To
                    </dt>
                    <dd className="text-paper/85">Aoife Brennan · Actor, Dublin</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="w-16 shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-paper/40">
                      Re
                    </dt>
                    <dd className="text-paper/85">Recall — Lead, Feature Film</dd>
                  </div>
                </dl>

                {/* the flag itself */}
                <div className="mt-6 flex items-start gap-3 rounded-[var(--radius)] border border-signal/40 bg-signal/[0.08] p-4">
                  <span
                    className="mt-0.5 inline-flex h-2 w-2 shrink-0 rounded-full bg-signal"
                    aria-hidden
                  />
                  <p className="text-[0.86rem] leading-relaxed text-paper/80">
                    <span className="font-medium text-paper">This message also reaches an agent.</span>{" "}
                    Aoife is represented by{" "}
                    <span className="text-paper/90">The Lir Agency</span>. Your message and any
                    self-tape request will be visible to her representation.
                  </p>
                </div>

                <div className="mt-6 h-24 rounded-[var(--radius)] border border-dashed border-paper/12 p-4">
                  <span className="font-mono text-[0.72rem] text-paper/30">
                    Type your message…
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="label !text-paper/40">Linked · verified</span>
                  <span
                    className="rounded-[var(--radius)] bg-paper px-5 py-2.5 text-[0.82rem] font-medium text-ink"
                    aria-hidden
                  >
                    Send
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* (e) — For agents: how representation gets listed ---------------- */}
      <section className="shell border-t border-line py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label">D — For agents</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                Get your house on the list.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[40ch] text-lead text-graphite">
                Listing is deliberate and light. We verify the house, place it in the right
                category, and every casting office in Ireland can reach you in a single BCC.
              </p>
            </Reveal>
          </div>

          <ol className="lg:col-span-7">
            {[
              { n: "01", t: "Send us the house", d: "Name, category, and the booking address you want casting directors to use." },
              { n: "02", t: "We verify & place", d: "A quick check against the register standard, then you're sorted into Adult, Child, Model or UK-based." },
              { n: "03", t: "Appear in the copy-list", d: "Your address ships inside the category's BCC list — no logins, no dashboard to keep." },
              { n: "04", t: "Get flagged automatically", d: "When your represented actors are messaged, the linked-agent note routes casting to you." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <li className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-6 transition-colors last:border-b hover:bg-paper-pure">
                  <span className="font-mono text-[0.75rem] text-ash">{s.n}</span>
                  <div>
                    <h3 className="text-[1.05rem] font-medium tracking-tight">{s.t}</h3>
                    <p className="mt-1.5 max-w-[46ch] text-[0.92rem] text-graphite">{s.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* (f) — Closing CTA band ------------------------------------------ */}
      <section className="border-y border-line">
        <div className="shell grid gap-10 py-24 md:py-32 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="label">E — Get listed / start casting</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h2 leading-[1] tracking-tight">
                <MaskLines lines={["Represent talent, or", "reach every agent at once."]} lineClassName="block" />
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[46ch] text-lead text-graphite">
                Agents, ask to be added to the directory. Casting directors, join free and copy the
                lists on your first job.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Link
              href="/contact"
              data-cursor
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-ink px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
            >
              To be listed
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/join?role=casting"
              data-cursor
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-ink px-7 py-3.5 text-[0.9rem] font-medium text-paper transition-colors duration-500 hover:bg-signal"
            >
              Start casting free
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- inlined: the stylised copy-list UI mock ---------- */

function CopyListMock() {
  const categories = AGENT_CATEGORIES.map((c) => c.label);
  const [active, setActive] = useState<string>(categories[0] ?? "");
  const [copied, setCopied] = useState<"list" | "job" | null>(null);

  const entries = useMemo<AgentEntry[]>(() => AGENT_LISTS[active] ?? [], [active]);
  const bcc = useMemo(() => entries.map((e) => e.email).join(", "), [entries]);

  const jobPreview = `Casting — ${active}
Feature Film · Lead & supporting roles
Shoot: Dublin, four weeks · SAG-equivalent day rate

Seeking Irish-based talent, playing age 20–35, for a feature
now in pre-production. Self-tapes via Actorly Instacast.
Submissions close Friday. Reply to this address to submit.

— Sent via Actorly · ${SITE.domain}`;

  const copy = (which: "list" | "job", text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(which);
    window.setTimeout(() => setCopied((c) => (c === which ? null : c)), 1800);
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-line bg-paper-pure">
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
        </div>
        <span className="label">Agent copy-list</span>
        <span className="font-mono text-[0.7rem] text-ash">REC · {entries.length} houses</span>
      </div>

      {/* category tabs */}
      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-4">
        {categories.map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              data-cursor
              onClick={() => {
                setActive(c);
                setCopied(null);
              }}
              aria-pressed={on}
              className={
                "rounded-full border px-4 py-2 text-[0.82rem] transition-colors duration-300 " +
                (on
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-graphite hover:border-ink hover:text-ink")
              }
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* two boxes: the BCC list + the job preview */}
      <div className="grid gap-px sm:grid-cols-2">
        {/* BCC list box */}
        <div className="flex flex-col border-b border-line p-5 sm:border-b-0 sm:border-r">
          <div className="flex items-center justify-between">
            <span className="label">BCC list</span>
            <CopyButton
              label="Copy"
              done={copied === "list"}
              onClick={() => copy("list", bcc)}
            />
          </div>

          <ul className="mt-4 flex-1 space-y-2.5">
            <AnimatePresence mode="popLayout" initial={false}>
              {entries.map((e, i) => (
                <motion.li
                  key={e.email}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.5, ease: EASE.film, delay: i * 0.03 }}
                  className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-2.5 last:border-b-0"
                >
                  <span className="text-[0.9rem] text-ink">{e.house}</span>
                  <span className="truncate font-mono text-[0.74rem] text-ash">{e.email}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <p className="mt-4 font-mono text-[0.72rem] leading-relaxed text-ash">
            Pastes as one BCC line. Every agent stays blind-copied — they never see each other.
          </p>
        </div>

        {/* job preview box */}
        <div className="flex flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="label">Job preview</span>
            <CopyButton
              label="Copy"
              done={copied === "job"}
              onClick={() => copy("job", jobPreview)}
            />
          </div>

          <pre className="mt-4 flex-1 overflow-x-auto whitespace-pre-wrap font-mono text-[0.76rem] leading-relaxed text-graphite">
            {jobPreview}
          </pre>
        </div>
      </div>

      {/* footer note */}
      <div className="flex items-center gap-3 border-t border-line px-5 py-3.5">
        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
        <p className="font-mono text-[0.72rem] text-ash">
          Sent from your own inbox — the submission arrives under your name, not Actorly&rsquo;s.
        </p>
      </div>
    </div>
  );
}

function CopyButton({
  label,
  done,
  onClick,
}: {
  label: string;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-cursor
      onClick={onClick}
      aria-live="polite"
      className={
        "inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors duration-300 " +
        (done
          ? "border-signal bg-signal text-paper"
          : "border-ink bg-ink text-paper hover:bg-signal hover:border-signal")
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={done ? "done" : "idle"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: EASE.film }}
        >
          {done ? "Copied ✓" : label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
