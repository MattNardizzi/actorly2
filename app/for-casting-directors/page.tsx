"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import Marquee from "@/components/cinematic/Marquee";
import FilmStripBand from "@/components/cinematic/FilmStripBand";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import MagneticButton from "@/components/cinematic/MagneticButton";
import { EASE, inView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  JOB_CATEGORIES,
  SEARCH_ATTRIBUTES,
  CASTING_STEPS,
  CASTING_ROSTER,
  AGENT_CATEGORIES,
  INSTACAST,
} from "@/lib/content";

/* ==========================================================================
   /for-casting-directors — SCENE 03: THE CASTING
   The power tools, shown as an editorial control room. Interactive but calm.
   ========================================================================== */

export default function ForCastingDirectorsPage() {
  return (
    <>
      <PageHeader
        scene="SCENE 03 — THE CASTING"
        kicker="For Casting Directors"
        titleLines={["Find anyone.", "Cast from one screen."]}
        lead="Search the whole register by any attribute. Post a role and route it to the exact actors who fit. Copy agent BCC lists, run self-tapes, and shortlist from a single dashboard — free to join, free to browse."
        meta={[
          { k: "Free to browse", v: "€0" },
          { k: "Every attribute", v: "15" },
          { k: "Agent BCC lists", v: "4" },
          { k: "Instacast inbox", v: "1–6" },
        ]}
      />

      {/* — Ticker: the eleven formats you cast — */}
      <div className="border-y border-line py-5 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] text-ink/80">
        <Marquee items={[...JOB_CATEGORIES]} speed={52} />
      </div>

      <JourneySection />
      <SearchSection />

      {/* — Film-strip divider: the register, running through the gate — */}
      <FilmStripBand label="Now Casting · The Register" speed={68} />

      <PostJobSection />
      <AgentsSection />
      <DashboardSection />
      <ClosingCTA />
    </>
  );
}

/* ------------------------------------------------------------------ *
 * (b) The casting journey — CASTING_STEPS
 * ------------------------------------------------------------------ */
function JourneySection() {
  return (
    <section className="shell py-28 md:py-40">
      <Reveal>
        <p className="label">01 — The casting</p>
      </Reveal>
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <h2 className="font-display text-h2 leading-[1] tracking-tight lg:col-span-7">
          <MaskLines
            lines={["Four moves, from", "an empty page to", "a cast you trust."]}
            lineClassName="block"
          />
        </h2>
        <div className="lg:col-span-5 lg:pt-3">
          <Reveal delay={0.1}>
            <p className="text-lead text-graphite">
              Everything a casting director needs lives on one screen — no spreadsheets,
              no dropboxes, no chasing tapes across five inboxes.
            </p>
          </Reveal>
        </div>
      </div>

      <ol className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {CASTING_STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06}>
            <li className="group flex h-full flex-col border-t border-line py-8 pr-6 transition-colors hover:bg-paper-pure">
              <span className="font-mono text-[0.75rem] text-ash">{s.n}</span>
              <h3 className="mt-8 text-[1.15rem] font-medium tracking-tight">{s.t}</h3>
              <p className="mt-2.5 text-[0.92rem] text-graphite">{s.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * (c) Search the register — SEARCH_ATTRIBUTES as interactive filters
 * ------------------------------------------------------------------ */
function SearchSection() {
  const [active, setActive] = useState<string[]>(["Age Range", "Accents", "Has Show Reel"]);

  const toggle = (label: string) =>
    setActive((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    );

  return (
    <section className="border-t border-line bg-paper-pure">
      <div className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">02 — Search the register</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[20ch] font-display text-h2 leading-[1] tracking-tight">
            Every actor in Ireland, filtered to the one you need.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[52ch] text-lead text-graphite">
            Stack any attribute to narrow the register in real time. Tap a filter to add
            it to your search — the query composes as you go.
          </p>
        </Reveal>

        {/* Filter chips */}
        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.028 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-14 flex flex-wrap gap-2.5"
        >
          {SEARCH_ATTRIBUTES.map((a) => {
            const on = active.includes(a.label);
            return (
              <motion.li
                key={a.label}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE.film } },
                }}
              >
                <button
                  type="button"
                  data-cursor
                  onClick={() => toggle(a.label)}
                  aria-pressed={on}
                  title={a.note || a.label}
                  className={cn(
                    "group rounded-full border px-5 py-2.5 text-[0.95rem] transition-colors duration-300",
                    on
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-graphite hover:border-ink hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "mr-2 inline-block transition-transform duration-300",
                      on ? "rotate-45 text-signal" : "text-ash group-hover:text-ink",
                    )}
                  >
                    +
                  </span>
                  {a.label}
                </button>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Live query line */}
        <Reveal delay={0.05}>
          <div className="mt-12 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-line pt-8">
            <span className="label shrink-0">Query</span>
            {active.length === 0 ? (
              <span className="font-mono text-[0.9rem] text-ash">
                Select attributes to compose a search…
              </span>
            ) : (
              <p className="font-mono text-[0.9rem] leading-relaxed text-ink">
                actors <span className="text-ash">where</span>{" "}
                <AnimatePresence initial={false} mode="popLayout">
                  {active.map((label, i) => (
                    <motion.span
                      key={label}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease: EASE.film }}
                      className="inline"
                    >
                      {i > 0 && <span className="text-ash"> · </span>}
                      <span className="text-signal">{label}</span>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </p>
            )}
          </div>
        </Reveal>

        {/* — The results: a contact sheet the query narrows down to — */}
        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-8">
              <p className="label">Results</p>
              <p className="font-mono text-[0.78rem] text-ash">
                <span className="text-ink">{SEARCH_RESULTS.length}</span> of{" "}
                {CASTING_ROSTER.length * 214} on the register
                {active.length > 0 && (
                  <span className="text-signal"> · {active.length} filter{active.length > 1 ? "s" : ""}</span>
                )}
              </p>
            </div>
          </Reveal>
          <RevealStagger
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
            stagger={0.05}
          >
            {SEARCH_RESULTS.map((c, i) => (
              <div key={c.name}>
                <PortraitFrame
                  name={c.name}
                  role={c.role}
                  age={c.age}
                  tc={c.tc}
                  seed={i + 3}
                  index={i}
                />
              </div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}

/** The eight actors the composed query narrows down to — the "results". */
const SEARCH_RESULTS = CASTING_ROSTER.slice(0, 8);

/* ------------------------------------------------------------------ *
 * (d) Post a job — category, role fields, routing
 * ------------------------------------------------------------------ */
const ROUTES = [
  { id: "all", label: "All actors", note: "Every matched actor on the register." },
  { id: "independent", label: "Independent actors", note: "Unrepresented talent only." },
  { id: "agented", label: "Agented actors", note: "Only actors with a listed agent." },
] as const;
type RouteId = (typeof ROUTES)[number]["id"];

function PostJobSection() {
  const [category, setCategory] = useState<string>(JOB_CATEGORIES[0]);
  const [route, setRoute] = useState<RouteId>("all");
  const [selfTape, setSelfTape] = useState(true);

  return (
    <section className="border-t border-line">
      <div className="shell py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left column: intro + category + routing */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label">03 — Post a job</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[14ch] font-display text-h2 leading-[1] tracking-tight">
                Cast the role. Route it precisely.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[42ch] text-lead text-graphite">
                Pick a format, define each role, and send it only to the actors who fit —
                so their inbox stays relevant and your applications stay clean.
              </p>
            </Reveal>

            {/* Format picker */}
            <Reveal delay={0.14}>
              <div className="mt-12">
                <p className="label mb-4">Format</p>
                <div className="flex flex-wrap gap-2">
                  {JOB_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      data-cursor
                      onClick={() => setCategory(c)}
                      aria-pressed={category === c}
                      className={cn(
                        "rounded-[var(--radius)] border px-3.5 py-2 text-[0.82rem] transition-colors duration-300",
                        category === c
                          ? "border-ink bg-ink text-paper"
                          : "border-line text-graphite hover:border-ink hover:text-ink",
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Routing */}
            <Reveal delay={0.18}>
              <div className="mt-12">
                <p className="label mb-4">Send to</p>
                <div className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-line">
                  {ROUTES.map((r) => {
                    const on = route === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        data-cursor
                        onClick={() => setRoute(r.id)}
                        aria-pressed={on}
                        className={cn(
                          "flex items-center gap-4 border-b border-line px-5 py-4 text-left transition-colors duration-300 last:border-b-0",
                          on ? "bg-ink text-paper" : "bg-paper-pure hover:bg-paper",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors",
                            on ? "border-paper" : "border-mist",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-colors",
                              on ? "bg-signal" : "bg-transparent",
                            )}
                          />
                        </span>
                        <span className="flex-1">
                          <span className="text-[0.95rem] font-medium">{r.label}</span>
                          <span
                            className={cn(
                              "mt-0.5 block text-[0.82rem]",
                              on ? "text-paper/60" : "text-graphite",
                            )}
                          >
                            {r.note}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: the role card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-[var(--radius)] border border-line bg-paper-pure p-7 md:p-10">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="label">Role · Draft</span>
                  <span className="font-mono text-[0.72rem] text-ash">{category}</span>
                </div>

                <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <Field label="Character name" value="MAEVE" />
                  <Field label="Playing age" value="28 – 36" />
                  <Field label="Gender" value="Female" />
                  <Field label="Ethnicity" value="Open" />
                  <div className="sm:col-span-2">
                    <p className="label mb-2.5">Description</p>
                    <p className="text-[0.98rem] leading-relaxed text-ink">
                      A quick-witted Dublin barrister returning to her home village for a
                      funeral she&rsquo;d rather skip. Dry, guarded, unravelling by degrees.
                      Strong regional accent an advantage.
                    </p>
                  </div>
                </div>

                {/* Self-tape toggle */}
                <div className="mt-9 flex items-center justify-between border-t border-line pt-6">
                  <div>
                    <p className="text-[0.98rem] font-medium tracking-tight">
                      Request a self-tape
                    </p>
                    <p className="mt-0.5 text-[0.85rem] text-graphite">
                      Applicants tape via Instacast, delivered to your dashboard.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={selfTape}
                    data-cursor
                    onClick={() => setSelfTape((v) => !v)}
                    className={cn(
                      "relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-300",
                      selfTape ? "border-signal bg-signal/15" : "border-line bg-paper",
                    )}
                  >
                    <motion.span
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 34 }}
                      className={cn(
                        "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full",
                        selfTape ? "left-[1.55rem] bg-signal" : "left-[0.15rem] bg-ash",
                      )}
                    />
                  </button>
                </div>

                {/* Footer routing echo */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                  <span className="label">Routing</span>
                  <span className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[0.78rem] text-ink">
                    → {ROUTES.find((r) => r.id === route)?.label}
                  </span>
                  {selfTape && (
                    <span className="rounded-full border border-signal/40 bg-signal/[0.06] px-3.5 py-1.5 font-mono text-[0.78rem] text-signal">
                      + Instacast tape
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="label mb-2">{label}</p>
      <p className="font-display text-[1.35rem] leading-none tracking-tight text-ink">{value}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * (e) Reach agents — copy BCC lists by category, preview to paste
 * ------------------------------------------------------------------ */
function AgentsSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (label: string) => {
    const stub = `agents+${label.toLowerCase().replace(/[^a-z]+/g, "-")}@actorly.ie`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(stub);
      }
    } catch {
      /* clipboard may be unavailable — UI still confirms the action */
    }
    setCopied(label);
    window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
  };

  return (
    <section className="border-t border-line bg-ink text-paper">
      <div className="shell py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label !text-paper/50">04 — Reach the agents</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
                Copy a BCC list. Paste it into your own inbox.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[44ch] text-lead text-paper/60">
                Every agent category is a single clean address list. Preview the job,
                copy the list, and send from the email your agents already know.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                href="/agents"
                data-cursor
                className="mt-10 inline-flex items-center gap-2 rounded-[var(--radius)] bg-paper px-7 py-3.5 text-[0.9rem] font-medium text-ink transition-colors duration-500 hover:bg-signal hover:text-paper"
              >
                Browse the agent directory
                <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-paper/15">
              {AGENT_CATEGORIES.map((a, i) => (
                <Reveal key={a.label} delay={i * 0.05}>
                  <li className="group flex items-center justify-between gap-6 border-b border-paper/15 bg-paper/[0.02] px-6 py-6 transition-colors last:border-b-0 hover:bg-paper/[0.05]">
                    <div>
                      <p className="text-[1.05rem] font-medium tracking-tight">{a.label}</p>
                      <p className="mt-1 text-[0.85rem] text-paper/50">{a.note}</p>
                    </div>
                    <button
                      type="button"
                      data-cursor
                      onClick={() => copy(a.label)}
                      className={cn(
                        "shrink-0 rounded-[var(--radius)] border px-4 py-2 font-mono text-[0.75rem] uppercase tracking-widest transition-colors duration-300",
                        copied === a.label
                          ? "border-signal bg-signal text-paper"
                          : "border-paper/25 text-paper/80 hover:border-paper hover:bg-paper hover:text-ink",
                      )}
                    >
                      {copied === a.label ? "Copied ✓" : "Copy BCC"}
                    </button>
                  </li>
                </Reveal>
              ))}
            </ul>

            {/* Job preview to paste */}
            <Reveal delay={0.1}>
              <div className="mt-6 rounded-[var(--radius)] border border-paper/15 bg-paper/[0.02] p-6 font-mono text-[0.8rem] leading-relaxed text-paper/70">
                <p className="text-paper/40">// preview — the message your agents receive</p>
                <p className="mt-3">
                  <span className="text-paper/40">Subject:</span> Casting · MAEVE (28–36) ·
                  Feature Film
                </p>
                <p className="mt-1">
                  <span className="text-paper/40">Bcc:</span>{" "}
                  <span className="text-signal">agents+adult-actor@actorly.ie</span>
                </p>
                <p className="mt-3 text-paper/70">
                  Now casting a lead role for a feature shooting in the West. Submit
                  represented talent via the Actorly link below.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * (f) The dashboard — shortlist, rate 1–6, filter, sort, actions
 * ------------------------------------------------------------------ */
type Applicant = {
  id: string;
  name: string;
  role: string;
  tc: string;
  hasReel: boolean;
  agented: boolean;
  contacted: boolean;
  selfTaped: boolean;
};

const APPLICANTS: Applicant[] = [
  { id: "a1", name: "Aoife Brennan", role: "Maeve", tc: "00:41:12", hasReel: true, agented: true, contacted: false, selfTaped: true },
  { id: "a2", name: "Cillian Ward", role: "Fintan", tc: "00:12:03", hasReel: true, agented: false, contacted: true, selfTaped: false },
  { id: "a3", name: "Saoirse Nolan", role: "Maeve", tc: "01:02:55", hasReel: false, agented: true, contacted: false, selfTaped: true },
  { id: "a4", name: "Darragh Boyle", role: "Fintan", tc: "00:33:47", hasReel: true, agented: false, contacted: false, selfTaped: false },
  { id: "a5", name: "Méabh Kavanagh", role: "Maeve", tc: "00:58:19", hasReel: true, agented: true, contacted: true, selfTaped: true },
  { id: "a6", name: "Ronan Sheehy", role: "Fintan", tc: "00:07:31", hasReel: false, agented: false, contacted: false, selfTaped: false },
];

/** Six rated headshots for the shortlist strip (PortraitFrame thumbnails). */
const SHORTLIST = CASTING_ROSTER.slice(0, 6);
const SHORTLIST_RATINGS = [6, 4, 5, 3, 6, 2];

const FILTERS = [
  { id: "hasReel", label: "Has reel" },
  { id: "agented", label: "Agented" },
  { id: "contacted", label: "Contacted" },
  { id: "selfTaped", label: "Self-taped" },
] as const;
type FilterId = (typeof FILTERS)[number]["id"];
type SortId = "recent" | "alpha";

function DashboardSection() {
  const [ratings, setRatings] = useState<Record<string, number>>({ a1: 6, a5: 5, a3: 4 });
  const [filters, setFilters] = useState<FilterId[]>([]);
  const [sort, setSort] = useState<SortId>("recent");

  const toggleFilter = (id: FilterId) =>
    setFilters((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  const rows = useMemo(() => {
    const filtered = APPLICANTS.filter((a) => filters.every((f) => a[f]));
    const sorted = [...filtered].sort((x, y) =>
      sort === "alpha" ? x.name.localeCompare(y.name) : 0,
    );
    return sorted;
  }, [filters, sort]);

  return (
    <section className="border-t border-line bg-paper-pure">
      <div className="shell py-28 md:py-40">
        <Reveal>
          <p className="label">05 — The dashboard</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-[18ch] font-display text-h2 leading-[1] tracking-tight">
            Shortlist, rate, and cast — all on one screen.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[52ch] text-lead text-graphite">
            Every applicant arrives as a thumbnail with their tape attached. Rate one to
            six, filter to what matters, sort, message, or forward a favourite to a colleague.
          </p>
        </Reveal>

        {/* — The shortlist: rated headshots at a glance — */}
        <div className="mt-14">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-6">
              <p className="label">Your shortlist</p>
              <p className="font-mono text-[0.78rem] text-ash">
                6 held · <span className="text-signal">rated</span>
              </p>
            </div>
          </Reveal>
          <RevealStagger
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            stagger={0.05}
          >
            {SHORTLIST.map((c, i) => (
              <div key={c.name} className="relative">
                <PortraitFrame
                  name={c.name}
                  role={c.role}
                  age={c.age}
                  tc={c.tc}
                  seed={i + 5}
                  index={i}
                />
                {/* rating row overlaid on the frame */}
                <div className="pointer-events-none absolute inset-x-2 bottom-[3.1rem] flex justify-center gap-[3px]">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <span
                      key={n}
                      className={cn(
                        "h-[5px] w-[5px] rounded-full ring-1 ring-black/20",
                        n <= SHORTLIST_RATINGS[i] ? "bg-signal" : "bg-white/55",
                      )}
                    />
                  ))}
                </div>
              </div>
            ))}
          </RevealStagger>
        </div>

        {/* Controls */}
        <Reveal delay={0.12}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label mr-1">Filter</span>
              {FILTERS.map((f) => {
                const on = filters.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    data-cursor
                    onClick={() => toggleFilter(f.id)}
                    aria-pressed={on}
                    className={cn(
                      "rounded-full border px-4 py-2 text-[0.82rem] transition-colors duration-300",
                      on
                        ? "border-ink bg-ink text-paper"
                        : "border-line text-graphite hover:border-ink hover:text-ink",
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <span className="label mr-1">Sort</span>
              {(
                [
                  { id: "recent", label: "Recent" },
                  { id: "alpha", label: "A–Z" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-cursor
                  onClick={() => setSort(s.id)}
                  aria-pressed={sort === s.id}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[0.82rem] transition-colors duration-300",
                    sort === s.id
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-graphite hover:border-ink hover:text-ink",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Applicant grid */}
        <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rows.map((a) => (
              <motion.li
                key={a.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: EASE.film }}
                className="group flex flex-col rounded-[var(--radius)] border border-line bg-paper p-4"
              >
                {/* Film-frame thumbnail placeholder */}
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] border border-line"
                  style={{
                    background:
                      "linear-gradient(135deg, #eceae4 0%, #dcdad3 55%, #e7e5df 100%)",
                  }}
                >
                  <span className="absolute left-2.5 top-2.5 rounded-sm bg-ink/80 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-widest text-paper">
                    {a.selfTaped ? "● Self-tape" : "No tape"}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 font-mono text-[0.62rem] tracking-wider text-ink/45">
                    {a.tc}
                  </span>
                  {/* initials monogram as stand-in headshot */}
                  <span className="absolute inset-0 grid place-items-center font-display text-[2.6rem] text-ink/20">
                    {a.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                </div>

                {/* Meta */}
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[0.98rem] font-medium tracking-tight">{a.name}</p>
                    <p className="label mt-1">Reading · {a.role}</p>
                  </div>
                  <div className="flex shrink-0 gap-1.5 pt-1">
                    {a.hasReel && <Tag>Reel</Tag>}
                    {a.agented && <Tag>Agent</Tag>}
                    {a.contacted && <Tag muted>Sent</Tag>}
                  </div>
                </div>

                {/* Rate 1–6 */}
                <div className="mt-4 flex items-center gap-1.5">
                  <span className="label mr-1">Rate</span>
                  {[1, 2, 3, 4, 5, 6].map((n) => {
                    const on = (ratings[a.id] ?? 0) >= n;
                    return (
                      <button
                        key={n}
                        type="button"
                        data-cursor
                        aria-label={`Rate ${a.name} ${n} of 6`}
                        onClick={() =>
                          setRatings((r) => ({
                            ...r,
                            [a.id]: r[a.id] === n ? 0 : n,
                          }))
                        }
                        className={cn(
                          "h-6 w-6 rounded-[var(--radius)] border text-[0.7rem] font-medium transition-colors duration-200",
                          on
                            ? "border-signal bg-signal text-paper"
                            : "border-line text-ash hover:border-ink hover:text-ink",
                        )}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  <Action>Message</Action>
                  <Action>Request tape</Action>
                  <Action>Forward</Action>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {rows.length === 0 && (
          <p className="mt-10 border-t border-line pt-8 font-mono text-[0.9rem] text-ash">
            No applicants match those filters — clear one to widen the shortlist.
          </p>
        )}

        {/* Instacast footnote */}
        <Reveal delay={0.05}>
          <p className="mt-12 max-w-[60ch] border-t border-line pt-8 text-[0.9rem] text-graphite">
            {INSTACAST.ratings} Tapes attach to the exact role, and favourites can be
            batch-invited to tape again in one send.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Tag({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest",
        muted ? "border-line text-ash" : "border-ink/20 text-graphite",
      )}
    >
      {children}
    </span>
  );
}

function Action({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      data-cursor
      className="rounded-[var(--radius)] border border-line px-3 py-1.5 text-[0.78rem] text-graphite transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * (g) Closing CTA → /join?role=casting
 * ------------------------------------------------------------------ */
function ClosingCTA() {
  return (
    <section className="border-t border-line">
      <div className="shell py-28 text-center md:py-40">
        <Reveal>
          <p className="label">Free to join</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-[16ch] font-display text-h1 leading-[0.95] tracking-tight">
            <MaskLines
              lines={["Start casting", "from one screen."]}
              lineClassName="block"
            />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[46ch] text-lead text-graphite">
            Casting directors join free — search the register, post roles, reach agents,
            and run self-tapes from day one.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/join?role=casting" variant="solid">
              Join as Casting Director
            </MagneticButton>
            <MagneticButton href="/pricing" variant="outline">
              See pricing
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
