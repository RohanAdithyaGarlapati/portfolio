import localFont from "next/font/local";

// Self-hosted variable fonts. Vendored into src/fonts so the site renders
// the real typefaces offline, with no external font request at runtime.

export const display = localFont({
  src: "../fonts/fraunces-latin-full-normal.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "100 900",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sans = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});

export const mono = localFont({
  src: "../fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-mono",
  display: "swap",
  weight: "300 700",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});
