"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV, SITE } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // the homepage hero is a DARK projection — the nav rides light over it until you
  // scroll into the white content below (or open the mobile menu)
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE.film, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border] duration-500",
          scrolled
            ? "border-b border-line bg-paper/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="shell flex h-[var(--nav-h)] items-center justify-between">
          <Link href="/" className="group flex items-center gap-2" data-cursor>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal transition-transform duration-500 group-hover:scale-150" />
            <span className={cn("text-[1.15rem] font-medium lowercase tracking-tight transition-colors duration-500", overHero && "text-paper")}>
              {SITE.name.toLowerCase()}
            </span>
            <span className="label !text-[0.55rem] !tracking-[0.3em] text-ash">IE</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  data-cursor
                  className={cn(
                    "relative px-3 py-2 text-[0.85rem] transition-colors duration-300",
                    overHero ? "text-paper/70 hover:text-paper" : "text-graphite hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              data-cursor
              className={cn(
                "hidden px-3 py-2 text-[0.85rem] transition-colors sm:block",
                overHero ? "text-paper/70 hover:text-paper" : "text-graphite hover:text-ink",
              )}
            >
              Log in
            </Link>
            <Link
              href="/join"
              data-cursor
              className={cn(
                "hidden rounded-[var(--radius)] px-4 py-2 text-[0.85rem] font-medium transition-colors duration-500 sm:inline-flex",
                overHero ? "bg-paper text-ink hover:bg-signal hover:text-paper" : "bg-ink text-paper hover:bg-signal",
              )}
            >
              Join
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center md:hidden"
              aria-label="Menu"
              data-cursor
            >
              <div className="flex flex-col gap-1.5">
                <span className={cn("h-px w-6 transition-transform", overHero ? "bg-paper" : "bg-ink", open && "translate-y-[3px] rotate-45")} />
                <span className={cn("h-px w-6 transition-transform", overHero ? "bg-paper" : "bg-ink", open && "-translate-y-[3px] -rotate-45")} />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col bg-paper px-[var(--gutter)] pt-[var(--nav-h)] md:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {[...NAV, { label: "Log in", href: "/login" }, { label: "Join", href: "/join" }].map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: EASE.film, delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-[13vw] leading-[1.05] tracking-tight text-ink"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <p className="label pb-8">{SITE.established} · {SITE.domain}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
