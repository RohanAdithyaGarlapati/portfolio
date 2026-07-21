"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/data/site";
import Magnetic from "../Magnetic";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="invert-band relative z-10 mt-8 pb-10 pt-24 md:pt-36">
      <div className="shell">
        <div className="grid grid-cols-6 gap-x-6 gap-y-6 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-3">
            <div
              className="flex items-baseline gap-4 border-t pt-4"
              style={{ borderColor: "rgba(239,235,226,0.28)" }}
            >
              <span className="num text-xs" style={{ color: "var(--accent)" }}>
                05
              </span>
              <span className="label">Contact</span>
            </div>
          </div>

          <div className="col-span-6 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="display display-wonk"
              style={{ fontSize: "clamp(2.6rem, 8.5vw, 8rem)" }}
            >
              Let us build
              <br />
              something.
            </motion.h2>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Magnetic strength={0.32}>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm"
                  style={{ background: "var(--paper)", color: "var(--ink)" }}
                >
                  <span className="label" style={{ color: "var(--ink)" }}>
                    Get in touch
                  </span>
                  <span aria-hidden>&#8599;</span>
                </a>
              </Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline serif text-lg md:text-2xl"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-20 grid grid-cols-6 gap-x-6 gap-y-10 border-t pt-8 lg:grid-cols-12"
          style={{ borderColor: "rgba(239,235,226,0.2)" }}
        >
          <div className="col-span-3 lg:col-span-3">
            <p className="label mb-3">Elsewhere</p>
            <ul className="space-y-1.5">
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline serif text-lg"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3 lg:col-span-3">
            <p className="label mb-3">Based in</p>
            <p className="serif text-lg">{profile.location}</p>
            <p className="mt-1 text-sm" style={{ color: "rgba(239,235,226,0.6)" }}>
              {profile.availability}
            </p>
          </div>

          <div className="col-span-6 lg:col-span-3">
            <p className="label mb-3">Resume</p>
            <Link
              href={profile.resumeHref}
              className="link-underline serif text-lg"
            >
              Download PDF
            </Link>
          </div>

          <div className="col-span-6 lg:col-span-3 lg:text-right">
            <p className="label mb-3">Colophon</p>
            <p className="text-sm" style={{ color: "rgba(239,235,226,0.6)" }}>
              Set in Fraunces, Inter, and Space Grotesk. Built with Next.js.
            </p>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col justify-between gap-2 md:flex-row"
          style={{ color: "rgba(239,235,226,0.5)" }}
        >
          <span className="label">
            &copy; {year} {profile.name}
          </span>
          <span className="label">Designed and built with care</span>
        </div>
      </div>
    </footer>
  );
}
