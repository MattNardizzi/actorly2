/* ============================================================================
   ACTORLY — CONTENT MODEL (single source of truth)
   Derived from the product concept + castandhire.ie structure (content only).
   Every page imports from here so copy & taxonomy never drift.
   ========================================================================== */

export const SITE = {
  name: "Actorly",
  domain: "actorly.ie",
  region: "Ireland",
  tagline: "The casting register for a new Irish screen.",
  descriptor:
    "Ireland's subscription casting platform — where actors are seen and casting directors find them.",
  email: "hello@actorly.ie",
  established: "EST. DUBLIN",
};

/* — Primary navigation — */
export type NavLink = { label: string; href: string; sub?: NavLink[] };

export const NAV: NavLink[] = [
  { label: "For Actors", href: "/for-actors" },
  { label: "For Casting", href: "/for-casting-directors" },
  { label: "Instacast", href: "/instacast" },
  { label: "Agents", href: "/agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "The Platform",
    links: [
      { label: "For Actors", href: "/for-actors" },
      { label: "For Casting Directors", href: "/for-casting-directors" },
      { label: "Instacast Self-Tapes", href: "/instacast" },
      { label: "Agents", href: "/agents" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Actorly", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Join as Actor", href: "/join?role=actor" },
      { label: "Join as Casting Director", href: "/join?role=casting" },
    ],
  },
];

/* — Casting job categories (from concept) — */
export const JOB_CATEGORIES = [
  "Feature Film",
  "Short Film",
  "Student Film",
  "TV Series",
  "Advertisement",
  "Theatre",
  "Print",
  "Live Event",
  "Music Video",
  "Voice Work",
  "Radio",
] as const;

/* — The attributes a Casting Director can search an actor by (from concept) — */
export const SEARCH_ATTRIBUTES = [
  { label: "Name", note: "Search by an individual" },
  { label: "Gender", note: "" },
  { label: "Age Range", note: "Playing age, not birthday" },
  { label: "Ethnicity", note: "" },
  { label: "Eye Colour", note: "" },
  { label: "Hair Colour", note: "" },
  { label: "Hair Length", note: "" },
  { label: "Facial Hair", note: "" },
  { label: "Height", note: "" },
  { label: "Body Type", note: "" },
  { label: "Accents", note: "" },
  { label: "Languages", note: "" },
  { label: "Sports", note: "Listed physical skills" },
  { label: "Has Show Reel", note: "Filter to reel-ready" },
  { label: "Has Voice Reel", note: "Filter to voiced talent" },
] as const;

/* — Everything an actor's profile holds — */
export const PROFILE_FIELDS = [
  "Headshot / Avatar",
  "Photo Gallery",
  "Show Reel",
  "Voice Reel",
  "Résumé & Credits",
  "Training",
  "Skills",
  "Languages",
  "Accents",
  "Height & Physical",
  "Contact Preferences",
] as const;

/* — Agent directory categories (from concept) — */
export const AGENT_CATEGORIES = [
  { label: "Adult Actor Agents", note: "Represented adult performers" },
  { label: "Child Actor Agents", note: "Represented minors, guardianed" },
  { label: "Model Agents", note: "Print & commercial models" },
  { label: "UK-Based Agents", note: "Cross-water representation" },
] as const;

/* — Actor approval gate: the minimum to be admin-approved (from concept) — */
export const APPROVAL_STEPS = [
  {
    n: "01",
    title: "Upload a headshot",
    body: "A clear avatar headshot is the face of your register entry.",
  },
  {
    n: "02",
    title: "Add your experience",
    body: "At least one past role or credit from your résumé.",
  },
  {
    n: "03",
    title: "List your training",
    body: "Where you trained — the foundation casting looks for.",
  },
  {
    n: "04",
    title: "Request approval",
    body: "Our team reviews your profile against the register's standard, then activates you for jobs.",
  },
] as const;

/* — Instacast self-tape pricing (from concept) — */
export const INSTACAST = {
  name: "Instacast",
  line: "Record at home. Deliver in a click.",
  single: { price: "€5", unit: "per self-tape", note: "One tape, processed and delivered." },
  unlimited: {
    price: "€50",
    unit: "per year",
    note: "Unlimited self-tapes for twelve months.",
  },
  ratings: "Directors rate every tape 1–6 to sort their shortlist.",
  cdFeatures: [
    "Tapes attach to the exact role & application",
    "Rate 1–6 to build a favourites shortlist",
    "Download, or forward to an off-platform colleague",
    "Batch-invite favourites to tape in one send",
  ],
} as const;

/* — Membership / pricing tiers — */
export const PRICING = [
  {
    id: "actor",
    name: "Actor",
    price: "€12",
    cadence: "/ month",
    blurb: "Your professional register entry, seen by Ireland's casting directors.",
    features: [
      "Full profile — reels, gallery, résumé, skills",
      "PDF résumé auto-import",
      "Apply to jobs matched to your casting type",
      "Direct messages from casting directors",
      "Notification controls & privacy over your number",
    ],
    cta: "Join as Actor",
    href: "/join?role=actor",
    featured: false,
  },
  {
    id: "casting",
    name: "Casting Director",
    price: "€0",
    cadence: "to browse",
    blurb: "Search the register, post jobs, message talent, run self-tapes.",
    features: [
      "Search actors across every attribute",
      "Post jobs & route to matched actors",
      "Copy agent BCC lists by category",
      "Shortlist, rate 1–6, sort & filter applicants",
      "Instacast self-tape inbox per role",
    ],
    cta: "Join as Casting Director",
    href: "/join?role=casting",
    featured: true,
  },
  {
    id: "instacast",
    name: "Instacast Unlimited",
    price: "€50",
    cadence: "/ year",
    blurb: "For working actors — unlimited self-tape delivery for a full year.",
    features: [
      "Unlimited self-tape processing",
      "Priority delivery to casting dashboards",
      "Replaces the €5 per-tape processing fee",
      "One flat price, twelve months",
    ],
    cta: "Add Instacast",
    href: "/join?role=actor&plan=instacast",
    featured: false,
  },
] as const;

/* — How it works, per audience — */
export const ACTOR_STEPS = [
  { n: "01", t: "Build your register entry", d: "Headshot, reels, résumé, skills. Or upload your PDF résumé and let Actorly populate it for you." },
  { n: "02", t: "Get approved", d: "Meet the register standard and our team activates you for jobs across Ireland." },
  { n: "03", t: "Be found & apply", d: "Casting directors search you by type; matched jobs arrive in your inbox to apply with one click." },
  { n: "04", t: "Self-tape with Instacast", d: "Record at home, deliver straight to the director's dashboard — no dropboxes, no chase." },
] as const;

export const CASTING_STEPS = [
  { n: "01", t: "Search the register", d: "Filter Ireland's actors by any attribute — age, accent, reel, body type, sport, and more." },
  { n: "02", t: "Post the job", d: "Title, category, deadline, pay, roles. Route it to all actors, independents, or agented talent." },
  { n: "03", t: "Reach the agents", d: "Copy category BCC lists and preview the job to send from your own inbox — one clean paste." },
  { n: "04", t: "Cast from the dashboard", d: "Shortlist thumbnails, rate 1–6, request Instacast tapes, message talent, and forward favourites." },
] as const;

/* — Trust / stats strip (placeholder figures, editorially phrased) — */
export const STATS = [
  { figure: "1 register", label: "Every professional Irish actor, one place" },
  { figure: "11 formats", label: "Feature to voice, theatre to print" },
  { figure: "€5", label: "Per Instacast self-tape — or €50 a year" },
  { figure: "1 click", label: "From matched email to application" },
] as const;

/* — Testimonials (structure only from castandhire; copy is original placeholder) — */
export const TESTIMONIALS = [
  {
    quote:
      "I uploaded my résumé PDF and my whole profile just… appeared. I was submitting for roles the same afternoon.",
    name: "Aoife Brennan",
    role: "Actor · Dublin",
  },
  {
    quote:
      "Searching by accent and reel cut a two-day shortlist to twenty minutes. Instacast delivered the tapes straight to me.",
    name: "Cormac Doyle",
    role: "Casting Director",
  },
  {
    quote:
      "The agent copy-lists alone save me an afternoon on every project. It's the tool the industry here has been missing.",
    name: "Niamh Kelly",
    role: "Casting Director · Screen",
  },
] as const;

/* — Casting roster: names for portrait grids / film strips (placeholder faces) — */
export const CASTING_ROSTER = [
  { name: "A. Brennan", role: "Lead", age: "20s", tc: "00:14:22" },
  { name: "C. Doyle", role: "Support", age: "30s", tc: "00:02:09" },
  { name: "N. Kelly", role: "Voice", age: "40s", tc: "00:41:57" },
  { name: "S. Ó Riain", role: "Lead", age: "20s", tc: "00:07:33" },
  { name: "M. Walsh", role: "Featured", age: "50s", tc: "00:22:14" },
  { name: "R. Byrne", role: "Support", age: "30s", tc: "00:11:03" },
  { name: "L. Nolan", role: "Lead", age: "teen", tc: "00:31:48" },
  { name: "F. Gallagher", role: "Character", age: "60s", tc: "00:05:52" },
  { name: "E. Murphy", role: "Voice", age: "20s", tc: "00:18:37" },
  { name: "D. Fitzgerald", role: "Support", age: "40s", tc: "00:09:19" },
  { name: "T. Quinn", role: "Lead", age: "30s", tc: "00:27:41" },
  { name: "G. Hughes", role: "Featured", age: "20s", tc: "00:03:26" },
] as const;

export function rosterCard(i: number) {
  return CASTING_ROSTER[i % CASTING_ROSTER.length];
}

/* — FAQ (derived from concept mechanics) — */
export const FAQ = [
  {
    q: "How do actors get approved?",
    a: "Verify your email, then add a headshot, at least one past credit, and your training. Request approval and our team reviews your entry against the register standard before activating you for jobs.",
  },
  {
    q: "What is Instacast?",
    a: "Instacast is Actorly's self-tape pipeline. Record at home and deliver directly into the casting director's dashboard for a €5 processing fee — or €50 for unlimited tapes for a year.",
  },
  {
    q: "Do casting directors pay?",
    a: "No. Casting directors join free to search the register, post jobs, message talent, and receive self-tapes.",
  },
  {
    q: "Can I control who contacts me?",
    a: "Yes. You choose whether casting directors can message your phone number, and you set notification preferences for jobs and newsletters — or unsubscribe from everything.",
  },
  {
    q: "How do agents fit in?",
    a: "Casting directors can copy agent BCC lists by category and send jobs from their own inbox. If an actor lists an agent, messages to that actor are flagged as also reaching their agent.",
  },
  {
    q: "How are jobs matched to me?",
    a: "Jobs only reach actors who fit the role — gender, age range and other criteria — so your inbox stays relevant, not noisy.",
  },
] as const;
