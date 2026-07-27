"use client";

import { motion } from "framer-motion";
import { profile, education } from "@/data/site";
import AnimatedText from "../AnimatedText";
import SectionHead from "../SectionHead";

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 md:py-36">
      <div className="shell">
        <SectionHead index="01" label="About" title="Profile" />

        {/* Oversized statement */}
        <div className="mt-16 grid grid-cols-6 gap-x-6 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-10 lg:col-start-3">
            <h3
              className="display-medium"
              style={{ fontSize: "clamp(1.6rem, 3.6vw, 3.5rem)" }}
            >
              <AnimatedText
                text="I turn business questions into predictive models and data products that teams can measure and trust."
                stagger={0.018}
              />
            </h3>
          </div>
        </div>

        {/* Body + education */}
        <div className="mt-16 grid grid-cols-6 gap-x-6 gap-y-14 md:mt-24 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-5 lg:col-start-3">
            {profile.about.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.85,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`text-ink-soft ${i === 0 ? "dropcap" : "mt-6"}`}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="col-span-6 lg:col-span-3 lg:col-start-10">
            <p className="label mb-6 border-t border-line-strong pt-4">
              Education
            </p>
            <ul>
              {education.map((e, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.85,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-b border-line py-5"
                >
                  <p className="serif text-xl leading-snug">{e.degree}</p>
                  <p className="mt-1 text-sm text-muted">{e.org}</p>
                  <div className="num mt-3 flex justify-between text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                    <span>{e.period}</span>
                    <span>{e.detail}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
