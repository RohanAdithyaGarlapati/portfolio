"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "/#about", n: "01" },
  { label: "Work", href: "/#work", n: "02" },
  { label: "Experience", href: "/#experience", n: "03" },
  { label: "Skills", href: "/#skills", n: "04" },
  { label: "Contact", href: "/#contact", n: "05" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[200] transition-all duration-500"
      style={{
        background: scrolled ? "var(--nav-veil)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
      }}
    >
      <div className="shell flex items-center justify-between py-4 md:py-5">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="serif text-lg md:text-xl">Rohan Adithya</span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--accent)" }}
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="group flex items-baseline gap-1.5">
              <span className="num text-[0.6rem] text-muted">{l.n}</span>
              <span className="link-underline label">{l.label}</span>
            </Link>
          ))}
          <Link
            href={profile.resumeHref}
            className="label rounded-full border border-line-strong px-4 py-2 transition-colors duration-400 hover:bg-ink hover:text-paper"
            style={{ color: "var(--ink)" }}
          >
            Resume
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
        <ThemeToggle />
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-[210] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className="block h-px w-6 transition-all duration-400"
            style={{
              background: open ? "var(--band-fg)" : "var(--ink)",
              transform: open ? "translateY(3.5px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block h-px w-6 transition-all duration-400"
            style={{
              background: open ? "var(--band-fg)" : "var(--ink)",
              transform: open ? "translateY(-3.5px) rotate(-45deg)" : "none",
            }}
          />
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="invert-band fixed inset-0 z-[205] md:hidden"
          >
            <div className="shell flex h-full flex-col justify-center gap-1">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.06,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b py-4"
                    style={{ borderColor: "var(--band-line)" }}
                  >
                    <span className="num text-xs" style={{ color: "var(--accent)" }}>
                      {l.n}
                    </span>
                    <span className="display-medium text-4xl">{l.label}</span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <Link
                  href={profile.resumeHref}
                  onClick={() => setOpen(false)}
                  className="label"
                >
                  Download resume
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
