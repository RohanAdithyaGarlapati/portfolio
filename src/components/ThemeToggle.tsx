"use client";

import { useEffect, useState } from "react";

/**
 * Light / dark switch. The active theme lives on <html data-theme="...">,
 * is applied before first paint by the inline script in layout.tsx, and is
 * persisted to localStorage.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === "dark" ? "dark" : "light"
    );
  }, []);

  const toggle = () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode etc. — theme still applies for this visit */
    }
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={`group flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-400 hover:border-accent ${className}`}
    >
      {/* Sun / moon drawn with plain shapes so it renders identically everywhere. */}
      <span
        aria-hidden
        className="relative block h-4 w-4 rounded-full transition-colors duration-400"
        style={{
          background: "var(--ink)",
        }}
      >
        {/* In light mode show a "moon" bite; in dark mode a plain sun disc. */}
        {theme !== "dark" && (
          <span
            className="absolute rounded-full transition-colors duration-400"
            style={{
              width: "0.8rem",
              height: "0.8rem",
              top: "-0.14rem",
              left: "0.3rem",
              background: "var(--paper)",
            }}
          />
        )}
      </span>
    </button>
  );
}
