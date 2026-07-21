# Rohan Adithya Garlapati. Portfolio

Personal portfolio for Rohan Adithya Garlapati, an AI and machine learning engineer.
Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. Editorial and
Swiss-inspired art direction with a visible column grid, print-style numbering and
marginalia, generated project marks, and restrained scroll-driven motion.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

Push the repository to GitHub and import it at vercel.com. No configuration is
required. The framework is detected automatically.

## Typography, self-hosted

The three typefaces are vendored into the repository as variable woff2 files in
`src/fonts` and loaded with `next/font/local`:

- Fraunces (display serif, variable: opsz, wght, SOFT, WONK)
- Inter (body sans, variable weight)
- Space Grotesk (labels and numerals, variable weight)

There is no request to Google Fonts at build time or at runtime. The site renders
the real typefaces offline, in CI, and in headless screenshots. Optical sizing and
the WONK axis are used deliberately: `.display` sets `opsz` 144 for the largest
headings, and `.display-wonk` enables the quirky alternates for the two biggest
moments only (the hero name and the contact headline).

## Editing content

All content lives in two files, so no component code needs to change to update
the site.

- `src/data/site.ts` profile, positioning, about, experience, education, skills, links.
- `src/data/projects.ts` the projects list.

To add a project, append one object to the `projects` array and give it a `group`
of either `"ai"` or `"frontend"`. It automatically gets a row in the right group
on the home index, its own detail page at `/projects/[slug]`, and its own
generated mark. Nothing else needs editing.

The array order is the render order, and the two groups are contiguous blocks
within it. Keeping them contiguous is what lets the generated marks guarantee
that no two neighbouring rows share a composition.

The group headings themselves live in the `groups` array at the top of the same
file, so their labels, notes, and order can be edited in one place.

Several projects are not pushed to GitHub yet. Their `links` array is empty and
marked with a TODO comment. To publish one, fill in:

```ts
links: [{ label: "GitHub", href: "https://github.com/..." }],
```

The detail page hides the Links block entirely when the array is empty, so an
unpublished project never shows a dead link.

Replace `public/resume.pdf` with the real resume. The download links point there.

## Generated project marks

There are no photographs in this portfolio, so `src/components/ProjectMark.tsx`
generates an abstract geometric composition for each project. There are eleven
archetypes: concentric rings, measure bars, dot matrix, diagonal field, arcs,
sunburst, cross grid, stepped blocks, half-tone, split rules, and nested
rectangles.

The archetype cycles by list position, so neighbouring projects never share a
form. Every parameter inside an archetype is derived from a hash of the slug, so
two projects on the same archetype still look entirely different, and the artwork
for a given slug is stable across builds. Because there are more projects than
archetypes, the cycle wraps; compositions on the second pass are mirrored so a
wrapped pair reads as two distinct marks rather than near-identical ones.

## Motion

- `framer-motion` scroll reveals, word-by-word text masks, staggered sequencing,
  magnetic buttons, and the mobile menu transition.
- `lenis` smooth scrolling, disabled automatically under `prefers-reduced-motion`.
- Custom cursor and magnetic buttons are implemented in-house.

All motion respects `prefers-reduced-motion`.

## Structure

```
src/
  app/
    layout.tsx            Root layout, fonts, providers
    fonts.ts              Self-hosted font declarations
    page.tsx              Home page
    template.tsx          Per-navigation entrance animation
    projects/[slug]/      Dynamic project detail pages
    globals.css           Design tokens, type scale, grid, print details
  components/
    Nav, Cursor, SmoothScroll, GridOverlay, Magnetic, Reveal,
    AnimatedText, Rule, SectionHead, ProjectMark
    sections/             Hero, Marquee, About, Projects, Experience,
                          Skills, Contact
  data/
    site.ts, projects.ts  All editable content
  fonts/                  Vendored variable woff2 files
```
