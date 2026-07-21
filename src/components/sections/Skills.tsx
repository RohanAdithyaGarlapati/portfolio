"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/site";
import SectionHead from "../SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24 md:py-36">
      <div className="shell">
        <SectionHead index="04" label="Capabilities" title="Toolkit" />

        <div className="mt-14 grid grid-cols-6 gap-x-6 gap-y-10 md:mt-20 lg:grid-cols-12">
          {skills.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{
                duration: 0.8,
                delay: (i % 3) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="col-span-6 border-t border-line-strong pt-4 lg:col-span-4"
            >
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="label">{group.label}</h3>
                <span className="num text-[0.68rem] text-muted">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="serif border-b border-line py-2 text-lg leading-snug md:text-xl"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
