"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { profile } from "@/data/site";

// Mask-revealed line. Plays on mount so the opening moment is immediate.
function Line({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span
      className="block overflow-hidden"
      style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}
    >
      <motion.span
        className={`block ${className}`}
        initial={{ y: "108%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fade: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-24 md:pb-12 md:pt-28"
    >
      {/* Top meta */}
      <motion.div style={{ opacity: fadeOut }} className="shell">
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="flex items-baseline justify-between gap-6 border-t border-line pt-4"
        >
          <span className="label">Portfolio, Edition 2026</span>
          <span className="label hidden sm:block">
            {profile.location} / {profile.availability}
          </span>
          <span className="label sm:hidden">{profile.location}</span>
        </motion.div>
      </motion.div>

      {/* Name composition */}
      <motion.div style={{ y }} className="shell relative">
        <div className="grid grid-cols-6 items-end gap-y-8 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-9">
            <motion.p
              variants={fade}
              initial="hidden"
              animate="show"
              custom={0.25}
              className="label mb-6 flex items-center gap-3 md:mb-9"
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              {profile.title}
            </motion.p>

            <h1
              className="display display-wonk"
              style={{
                fontSize: "clamp(2.6rem, 10.4vw, 10rem)",
                lineHeight: 0.94,
              }}
            >
              <Line delay={0.35}>Rohan</Line>
              <Line delay={0.47} className="pl-[0.08em]">
                Adithya
              </Line>
              <Line delay={0.59} className="outline-text pl-[0.02em]">
                Garlapati
              </Line>
            </h1>
          </div>

          {/* Marginalia */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={0.95}
            className="col-span-6 lg:col-span-3 lg:pb-4 lg:pl-8"
          >
            <div className="border-t border-line pt-4">
              <p className="label mb-3">Index</p>
              <ul className="space-y-1.5">
                {[
                  ["01", "About"],
                  ["02", "Selected Work"],
                  ["03", "Experience"],
                  ["04", "Capabilities"],
                ].map(([n, l]) => (
                  <li key={n} className="flex items-baseline gap-3 text-sm">
                    <span className="num text-xs text-muted">{n}</span>
                    <span className="serif">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom row */}
      <motion.div style={{ opacity: fadeOut }} className="shell">
        <div className="grid grid-cols-6 items-end gap-6 border-t border-line pt-5 lg:grid-cols-12">
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={0.85}
            className="col-span-6 display-medium max-w-[22ch] lg:col-span-5"
            style={{ fontSize: "clamp(1.15rem, 1.9vw, 1.85rem)" }}
          >
            {profile.positioning}
          </motion.p>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1.0}
            className="col-span-3 hidden lg:col-span-4 lg:block"
          >
            <p className="label mb-2">Currently</p>
            <p className="max-w-[30ch] text-sm leading-relaxed text-muted">
              Recently completed an MS in Data Intelligence at the University of
              South Florida. Building new AI projects.
            </p>
          </motion.div>

          <motion.a
            href="#work"
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1.1}
            className="group col-span-6 flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end"
          >
            <span className="label">Scroll to work</span>
            <span
              aria-hidden
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong transition-transform duration-500 ease-editorial group-hover:translate-y-1"
            >
              &#8595;
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
