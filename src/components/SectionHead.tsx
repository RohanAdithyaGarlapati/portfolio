"use client";

import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";

export default function SectionHead({
  index,
  label,
  title,
  count,
  note,
}: {
  index: string;
  label: string;
  title: string;
  count?: number;
  note?: string;
}) {
  return (
    <div className="grid grid-cols-6 gap-x-6 gap-y-8 lg:grid-cols-12">
      <div className="col-span-6 lg:col-span-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-baseline gap-4 border-t border-line-strong pt-4"
        >
          <span className="num text-xs text-accent">{index}</span>
          <span className="label">{label}</span>
        </motion.div>
      </div>

      <div className="col-span-6 lg:col-span-6">
        <h2
          className="display"
          style={{ fontSize: "clamp(2.75rem, 7vw, 6.5rem)" }}
        >
          <AnimatedText text={title} />
          {count !== undefined && (
            <sup className="num ml-3 align-super text-[0.22em] text-muted">
              ({String(count).padStart(2, "0")})
            </sup>
          )}
        </h2>
      </div>

      {note && (
        <div className="col-span-6 lg:col-span-3">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[34ch] border-t border-line pt-4 text-sm leading-relaxed text-muted"
          >
            {note}
          </motion.p>
        </div>
      )}
    </div>
  );
}
