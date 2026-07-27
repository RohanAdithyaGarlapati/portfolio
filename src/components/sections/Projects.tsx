"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { projects, groups } from "@/data/projects";
import ProjectMark from "../ProjectMark";
import SectionHead from "../SectionHead";

export default function Projects() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="work" className="relative z-10 py-24 md:py-36">
      <div className="shell">
        <SectionHead
          index="02"
          label="Selected Work"
          title="Projects"
          count={projects.length}
          note="Machine learning, data science, and interface work, grouped by discipline. More projects are in progress and will be added here."
        />

        {groups.map((group, gi) => {
          // Global array index is preserved so the mark archetypes, which cycle
          // by position, never repeat between neighbouring rows.
          const rows = projects
            .map((p, globalIndex) => ({ p, globalIndex }))
            .filter(({ p }) => p.group === group.id);

          return (
            <div key={group.id} className={gi === 0 ? "mt-16 md:mt-24" : "mt-24 md:mt-36"}>
              {/* Group header */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-6 items-end gap-x-6 gap-y-5 border-t-2 border-ink pt-5 lg:grid-cols-12"
              >
                <div className="col-span-6 lg:col-span-7">
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      className="num flex h-6 w-6 items-center justify-center rounded-full text-[0.62rem]"
                      style={{ background: "var(--accent)", color: "var(--paper)" }}
                    >
                      {group.index}
                    </span>
                    <span className="label">Group {group.index}</span>
                  </div>
                  <h3
                    className="display-medium"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2.9rem)" }}
                  >
                    {group.label}
                  </h3>
                </div>

                <div className="col-span-6 lg:col-span-4">
                  <p className="max-w-[42ch] text-sm leading-relaxed text-muted">
                    {group.note}
                  </p>
                </div>

                <div className="col-span-6 lg:col-span-1 lg:text-right">
                  <span className="num text-xs text-muted">
                    ({String(rows.length).padStart(2, "0")})
                  </span>
                </div>
              </motion.div>

              {/* Rows */}
              <div className="mt-10 border-t border-line-strong">
                {rows.map(({ p, globalIndex }, i) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-12% 0px" }}
                    transition={{
                      duration: 0.9,
                      delay: (i % 3) * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={`/projects/${p.slug}`}
                      onMouseEnter={() => setActive(p.slug)}
                      onMouseLeave={() => setActive(null)}
                      className="group block border-b border-line py-8 transition-opacity duration-500 md:py-10"
                      style={{
                        opacity:
                          active === null || active === p.slug ? 1 : 0.35,
                      }}
                    >
                      <div className="grid grid-cols-6 items-start gap-x-6 gap-y-6 lg:grid-cols-12">
                        <div className="col-span-1">
                          <span className="num text-xs text-muted">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="col-span-5 lg:col-span-5">
                          <h4
                            className="display-medium transition-transform duration-700 ease-editorial group-hover:translate-x-2"
                            style={{ fontSize: "clamp(1.6rem, 3.1vw, 3.1rem)" }}
                          >
                            {p.title}
                          </h4>
                          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">
                            {p.tagline}
                          </p>
                        </div>

                        <div className="col-span-4 col-start-2 lg:col-span-3 lg:col-start-auto">
                          <dl className="space-y-0">
                            {[
                              ["Year", p.year],
                              ["Field", p.category],
                              ["Stack", p.stack.slice(0, 3).join(", ")],
                            ].map(([k, v]) => (
                              <div
                                key={k}
                                className="flex justify-between gap-4 border-b border-line py-2"
                              >
                                <dt className="label">{k}</dt>
                                <dd className="text-right text-xs text-ink-soft">
                                  {v}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <div className="col-span-6 lg:col-span-3">
                          <div className="relative w-full overflow-hidden lg:ml-auto">
                            <motion.div
                              animate={{
                                scale: active === p.slug ? 1.04 : 1,
                                rotate: active === p.slug ? -1.2 : 0,
                              }}
                              transition={{
                                duration: 0.9,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            >
                              <ProjectMark
                                seed={p.slug}
                                index={globalIndex}
                                ratio="wide"
                                className="h-auto w-full text-ink"
                              />
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center gap-3 lg:mt-2 lg:pl-[8.333%]">
                        <span className="label transition-colors duration-500 group-hover:text-accent">
                          View project
                        </span>
                        <motion.span
                          aria-hidden
                          className="text-sm"
                          animate={{ x: active === p.slug ? 8 : 0 }}
                          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        >
                          &#8594;
                        </motion.span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
