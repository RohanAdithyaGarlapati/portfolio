"use client";

import { Fragment } from "react";
import { motion, Variants } from "framer-motion";

// Word-by-word mask reveal. Each word rises from behind a clip.
// Spaces are emitted as sibling text nodes so words stay separated and can wrap.
export default function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const child: Variants = {
    hidden: { y: "110%" },
    show: {
      y: "0%",
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.span
      className={className}
      aria-label={text}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      style={{ display: "inline" }}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            aria-hidden
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "top",
              paddingBottom: "0.15em",
              marginBottom: "-0.15em",
            }}
          >
            <motion.span variants={child} style={{ display: "inline-block" }}>
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
