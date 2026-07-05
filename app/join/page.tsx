"use client";

import { useState, useMemo, type ReactNode, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, MaskLines, RevealStagger } from "@/components/cinematic/Reveal";
import PortraitFrame from "@/components/cinematic/PortraitFrame";
import Reel from "@/components/cinematic/Reel";
import { EASE, inView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SITE, PRICING, APPROVAL_STEPS, CASTING_ROSTER } from "@/lib/content";

type Role = "actor" | "casting";

/* — Short reel caption beside the contact-sheet faces — */
const STATS_LINE = "Now enrolling actors";

/* — Benefits rail copy, pulled from the concept's pricing model — */
const ROLE_COPY: Record<
  Role,
  {
    slate: string;
    heading: string;
    price: string;
    priceNote: string;
    lede: string;
    benefits: readonly string[];
  }
> = {
  actor: {
    slate: "Role — Actor",
    heading: "Your entry on the register.",
    price: "€12",
    priceNote: "/ month",
    lede: "One professional profile, seen by every casting director in Ireland. Verify your email, build the minimum entry, get approved.",
    benefits: PRICING.find((p) => p.id === "actor")?.features ?? [],
  },
  casting: {
    slate: "Role — Casting Director",
    heading: "Cast from one screen.",
    price: "Free",
    priceNote: "to browse & post",
    lede: "Casting directors join free to search the whole register, post jobs, message talent, and run self-tapes from one dashboard.",
    benefits: PRICING.find((p) => p.id === "casting")?.features ?? [],
  },
};

export default function JoinPage() {
  const [role, setRole] = useState<Role>("actor");
  const [submitted, setSubmitted] = useState(false);

  // Controlled fields — one shared record keeps the two forms simple & typed.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState(""); // actor only, optional
  const [company, setCompany] = useState(""); // casting only, optional

  const copy = ROLE_COPY[role];

  const canSubmit = useMemo(
    () => name.trim() !== "" && email.trim() !== "" && password.trim() !== "",
    [name, email, password],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  const switchRole = (next: Role) => {
    if (next === role) return;
    setRole(next);
    // Wipe the role-specific optional field so it doesn't leak across forms.
    if (next === "actor") setCompany("");
    else setPhone("");
  };

  return (
    <main className="shell pt-[calc(var(--nav-h)+clamp(3.5rem,9vw,8rem))] pb-28 md:pb-40">
      {/* — Scene slate — */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE.film }}
        className="flex items-center gap-3"
      >
        <span className="label">Reg. 00 — Join the Register</span>
        <span className="h-px w-8 bg-line" />
        <span className="label">{SITE.established}</span>
      </motion.div>

      <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        {/* ————————————————————————— LEFT RAIL ————————————————————————— */}
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)]">
          <h1
            className="font-display leading-[0.95] tracking-tight"
            style={{ fontSize: "var(--text-h1)" }}
          >
            <MaskLines lines={["Take your", "place."]} lineClassName="block" />
          </h1>

          {/* — Join-the-register visual: a small contact sheet of real faces + a live reel — */}
          <div className="mt-9 flex items-center gap-5">
            {/* Three framed faces already on the register */}
            <RevealStagger className="flex -space-x-4" stagger={0.08}>
              {CASTING_ROSTER.slice(0, 3).map((c, i) => (
                <PortraitFrame
                  key={c.name}
                  name={c.name}
                  role={c.role}
                  age={c.age}
                  tc={c.tc}
                  seed={i + 2}
                  index={i}
                  className="w-[74px] shadow-[0_10px_30px_-16px_rgba(11,11,12,0.5)]"
                />
              ))}
            </RevealStagger>

            {/* A running film reel, spinning — the "now enrolling" signal */}
            <Reveal delay={0.15} className="flex items-center gap-3">
              <Reel size={44} duration={11} stroke="currentColor" className="text-ink/70" />
              <span className="flex flex-col leading-tight">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ash">
                  Reg. Open
                </span>
                <span className="mt-1 text-[0.9rem] font-medium tracking-tight text-ink">
                  {STATS_LINE}
                </span>
              </span>
            </Reveal>
          </div>

          {/* Role-reactive benefits panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.55, ease: EASE.film }}
              className="mt-10"
            >
              <p className="label">{copy.slate}</p>
              <h2 className="mt-4 max-w-[15ch] font-display text-h3 leading-[1.02] tracking-tight">
                {copy.heading}
              </h2>
              <p className="mt-5 max-w-[42ch] text-lead text-graphite">
                {copy.lede}
              </p>

              {/* Price chip */}
              <div className="mt-8 flex items-baseline gap-2 border-t border-line pt-6">
                <span className="font-display text-[2.6rem] leading-none tracking-tight">
                  {copy.price}
                </span>
                <span className="label">{copy.priceNote}</span>
              </div>

              {/* Benefits list — the film-frame checklist */}
              <ul className="mt-8 space-y-px">
                {copy.benefits.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: EASE.film,
                      delay: 0.08 + i * 0.05,
                    }}
                    className="grid grid-cols-[auto_1fr] items-start gap-4 border-t border-line py-4 last:border-b"
                  >
                    <span className="mt-1 font-mono text-[0.7rem] text-ash">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] text-graphite">{b}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ————————————————————————— RIGHT: THE FORM CARD ————————————————————————— */}
        <Reveal
          delay={0.1}
          className="rounded-[var(--radius)] border border-line bg-paper-pure p-7 md:p-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <Confirmation
                key="confirmation"
                email={email}
                role={role}
                onReset={() => setSubmitted(false)}
              />
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE.film }}
              >
                {/* — Segmented role toggle — */}
                <fieldset>
                  <legend className="label">Choose your role</legend>
                  <div
                    className="mt-4 grid grid-cols-2 gap-1 rounded-[var(--radius)] border border-line p-1"
                    role="tablist"
                    aria-label="Registration role"
                  >
                    <RoleTab
                      active={role === "actor"}
                      label="Actor"
                      sub="€12 / month"
                      onClick={() => switchRole("actor")}
                    />
                    <RoleTab
                      active={role === "casting"}
                      label="Casting Director"
                      sub="Free"
                      onClick={() => switchRole("casting")}
                    />
                  </div>
                </fieldset>

                <form onSubmit={handleSubmit} className="mt-8">
                  <div className="space-y-6">
                    <Field
                      id="name"
                      label="Full name"
                      value={name}
                      onChange={setName}
                      placeholder="Your name as it appears on the register"
                      autoComplete="name"
                      required
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />

                    {/* Role-specific optional field, morphs between the two forms */}
                    <AnimatePresence mode="wait" initial={false}>
                      {role === "actor" ? (
                        <motion.div
                          key="phone"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: EASE.film }}
                          className="overflow-hidden"
                        >
                          <Field
                            id="phone"
                            label="Phone"
                            optional
                            type="tel"
                            value={phone}
                            onChange={setPhone}
                            placeholder="You control who can see this"
                            autoComplete="tel"
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="company"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: EASE.film }}
                          className="overflow-hidden"
                        >
                          <Field
                            id="company"
                            label="Company / Production"
                            optional
                            value={company}
                            onChange={setCompany}
                            placeholder="Studio, production house, or independent"
                            autoComplete="organization"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Field
                      id="password"
                      label="Password"
                      type="password"
                      value={password}
                      onChange={setPassword}
                      placeholder="At least eight characters"
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  {/* — Role-specific footnote (the concept's flow) — */}
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={role}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="mt-7 border-t border-line pt-6 text-[0.9rem] leading-relaxed text-graphite"
                    >
                      {role === "actor" ? (
                        <>
                          After you sign up we&rsquo;ll email you a link to{" "}
                          <span className="text-ink">verify your address</span>.
                          Then build the minimum entry —{" "}
                          <span className="text-ink">a headshot</span>,{" "}
                          <span className="text-ink">one credit</span>, and{" "}
                          <span className="text-ink">your training</span> — and
                          our team approves you for jobs. Membership is{" "}
                          <span className="text-ink">€12 / month</span>.
                        </>
                      ) : (
                        <>
                          After you sign up we&rsquo;ll email you a link to{" "}
                          <span className="text-ink">verify your address</span>.
                          Casting directors join{" "}
                          <span className="text-ink">free</span> to search the
                          register, post jobs, and message talent — no card
                          required.
                        </>
                      )}
                    </motion.p>
                  </AnimatePresence>

                  <button
                    type="submit"
                    data-cursor
                    disabled={!canSubmit}
                    className={cn(
                      "mt-8 inline-flex w-full items-center justify-center rounded-[var(--radius)] px-7 py-4 text-[0.95rem] font-medium tracking-tight transition-colors duration-500",
                      canSubmit
                        ? "bg-ink text-paper hover:bg-signal"
                        : "cursor-not-allowed bg-mist/40 text-ash",
                    )}
                  >
                    {role === "actor"
                      ? "Create actor account"
                      : "Create casting account"}
                  </button>

                  <p className="mt-5 text-center text-[0.85rem] text-ash">
                    Already on the register?{" "}
                    <Link
                      href="/login"
                      data-cursor
                      className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
                    >
                      Log in
                    </Link>
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>

      {/* ————————————————————————— APPROVAL FILMSTRIP (actor context) ————————————————————————— */}
      <AnimatePresence>
        {role === "actor" && !submitted && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.7, ease: EASE.film }}
            className="mt-28 border-t border-line pt-14 md:mt-40"
          >
            <p className="label">After you verify — the four-frame approval</p>
            <motion.ol
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mt-10 grid gap-px sm:grid-cols-2 lg:grid-cols-4"
            >
              {APPROVAL_STEPS.map((s) => (
                <motion.li
                  key={s.n}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: EASE.film },
                    },
                  }}
                  className="flex h-full flex-col border-t border-line pt-6"
                >
                  <span className="font-mono text-[0.75rem] text-ash">
                    {s.n}
                  </span>
                  <h3 className="mt-4 text-[1.05rem] font-medium tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[26ch] text-[0.92rem] text-graphite">
                    {s.body}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ————————————————————————— CLOSING NOTE ————————————————————————— */}
      <Reveal className="mt-28 border-t border-line pt-14 md:mt-40">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-h3 leading-[1.05] tracking-tight lg:col-span-8">
            <MaskLines
              lines={[
                "One register for a new",
                "Irish screen — and your",
                "name is already on it.",
              ]}
              lineClassName="block"
            />
          </h2>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-body text-graphite">
              Questions before you join? Reach us at{" "}
              <a
                href={`mailto:${SITE.email}`}
                data-cursor
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
              >
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Reveal>
    </main>
  );
}

/* ————————————————————————— local pieces ————————————————————————— */

function RoleTab({
  active,
  label,
  sub,
  onClick,
}: {
  active: boolean;
  label: string;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      data-cursor
      className={cn(
        "relative flex flex-col items-center gap-1 rounded-[var(--radius)] px-4 py-3.5 text-center transition-colors duration-300",
        active ? "text-paper" : "text-graphite hover:text-ink",
      )}
    >
      {active && (
        <motion.span
          layoutId="role-pill"
          transition={{ duration: 0.45, ease: EASE.film }}
          className="absolute inset-0 -z-0 rounded-[var(--radius)] bg-ink"
        />
      )}
      <span className="relative z-10 text-[0.95rem] font-medium tracking-tight">
        {label}
      </span>
      <span
        className={cn(
          "relative z-10 font-mono text-[0.68rem] uppercase tracking-[0.18em]",
          active ? "text-paper/55" : "text-ash",
        )}
      >
        {sub}
      </span>
    </button>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  required,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "password" | "tel";
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="label">
          {label}
        </label>
        {optional && (
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mist">
            Optional
          </span>
        )}
      </div>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        data-cursor
        className="mt-3 w-full border-b border-line bg-transparent pb-3 text-[1.05rem] text-ink placeholder:text-mist transition-colors duration-300 focus:border-ink focus:outline-none"
      />
    </div>
  );
}

function Confirmation({
  email,
  role,
  onReset,
}: {
  email: string;
  role: Role;
  onReset: () => void;
}): ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE.film }}
      className="flex min-h-[26rem] flex-col justify-center py-6 text-center"
    >
      {/* REC-style live dot — the one signal-red moment */}
      <div className="mx-auto flex items-center gap-2.5">
        <motion.span
          animate={{ opacity: [1, 0.35, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-2 w-2 rounded-full bg-signal"
        />
        <span className="label !text-signal">Verification sent</span>
      </div>

      <h2 className="mx-auto mt-8 max-w-[16ch] font-display text-h2 leading-[1] tracking-tight">
        <MaskLines
          lines={["Check your", "inbox."]}
          lineClassName="block"
          stagger={0.1}
        />
      </h2>

      <p className="mx-auto mt-7 max-w-[38ch] text-lead text-graphite">
        We sent a verification link to{" "}
        <span className="text-ink">{email || "your email"}</span>. Open it to
        confirm your address and continue.
      </p>

      <p className="mx-auto mt-6 max-w-[40ch] text-[0.9rem] text-graphite">
        {role === "actor"
          ? "Once verified, you'll build the minimum entry — a headshot, one credit, and your training — for our team to approve."
          : "Once verified, your casting dashboard opens: search the register, post jobs, and message talent right away."}
      </p>

      <div className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={onReset}
          data-cursor
          className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to sign up
        </button>
        <span className="h-4 w-px bg-line" />
        <Link
          href="/login"
          data-cursor
          className="text-[0.9rem] text-graphite underline decoration-line underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
        >
          Go to log in
        </Link>
      </div>
    </motion.div>
  );
}
