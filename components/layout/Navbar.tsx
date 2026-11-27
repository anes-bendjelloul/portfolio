"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/profile";
import { Button } from "@/components/ui/Button";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-surface/90 backdrop-blur-md">
      <div className="container-page grid h-[72px] grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="Anes, home"
          className="group inline-flex w-fit items-center gap-2.5"
        >
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full border border-ink bg-surface font-serif text-xl shadow-[2px_2px_0_var(--color-ink)] transition-transform group-hover:-translate-y-0.5"
          >
            A
          </span>
          <span className="text-sm font-bold tracking-[0.16em]">ANES</span>
        </Link>

        <nav aria-label="Main" className="hidden justify-self-center md:block">
          <ul className="flex items-center gap-1 rounded-full border border-ink/15 bg-canvas/70 p-1.5">
            {navLinks.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full border border-ink/10 bg-surface shadow-soft"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden justify-self-end md:block">
          <Button href="/contact" className="px-5 py-2.5 text-xs uppercase tracking-[0.14em]">
            Hire me
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center justify-self-end rounded-full border border-ink/25 bg-surface text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-outline active:translate-y-0 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-surface md:hidden"
          >
            <nav aria-label="Mobile" className="container-page py-4">
              <ul className="flex flex-col">
                {navLinks.map(({ href, label }) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href} className="border-b border-line last:border-0">
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between py-4 text-3xl font-semibold tracking-[-0.03em] ${
                          active ? "text-accent" : "text-ink"
                        }`}
                      >
                        {label}
                        {active && (
                          <span aria-hidden className="size-2 rounded-full bg-accent" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Button
                href="/contact"
                arrow
                className="mt-5 w-full"
                onClick={() => setOpen(false)}
              >
                Let&apos;s talk
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
