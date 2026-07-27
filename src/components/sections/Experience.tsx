"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/site";
import SectionHead from "../SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 md:py-36">
      <div className="shell">
        <SectionHead index="03" label="Experience" title="Track Record" />

        <div className="mt-14 border-t border-line-strong md:mt-20">
          {experience.map((e, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.85,
                delay: (i % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid grid-cols-6 gap-x-6 gap-y-4 border-b border-line py-8 md:py-10 lg:grid-cols-12"
            >
              <div className="col-span-6 lg:col-span-1">
                <span className="num text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="col-span-6 lg:col-span-2">
                <p className="num text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  {e.period}
                </p>
              </div>

              <div className="col-span-6 lg:col-span-5">
                <h3
                  className="display-medium leading-tight"
                  style={{ fontSize: "clamp(1.35rem, 2.1vw, 2rem)" }}
                >
                  {e.role}
                </h3>
                <p className="mt-2 text-sm text-accent">{e.org}</p>
              </div>

              <div className="col-span-6 lg:col-span-4">
                <ul className="space-y-2.5">
                  {e.points.map((pt, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full"
                        style={{ background: "var(--accent)" }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
