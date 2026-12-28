"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#ai-workflow", label: "AI Workflow" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b backdrop-blur-md transition-colors duration-300 ${
          scrolled
            ? "border-line bg-canvas/95"
            : "border-line/70 bg-canvas/85"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="cursor-pointer font-display text-[23px] font-medium tracking-[-0.02em] text-ink"
          >
            Aiyebola Taye<span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="hidden cursor-pointer rounded-full bg-accent px-4 py-2 text-[12.5px] font-medium text-accent-ink transition-opacity duration-200 hover:opacity-90 sm:block"
            >
              Start a conversation
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/40 md:hidden"
            >
              {open ? (
                <X className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="border-b border-line bg-canvas md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8"
            aria-label="Mobile"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer border-b border-line/60 py-3 text-sm font-medium text-ink transition-colors last:border-b-0 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 cursor-pointer rounded-full bg-accent px-4 py-2.5 text-center text-sm font-medium text-accent-ink"
            >
              Start a conversation
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
