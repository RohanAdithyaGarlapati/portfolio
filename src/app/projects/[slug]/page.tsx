import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projectSlugs, projects } from "@/data/projects";
import { profile } from "@/data/site";
import ProjectMark from "@/components/ProjectMark";
import Reveal from "@/components/Reveal";
import AnimatedText from "@/components/AnimatedText";

export function generateStaticParams() {
  return projectSlugs();
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title}. ${profile.name}`,
    description: project.tagline,
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="relative z-10 pt-24 md:pt-28">
      <div className="shell">
        {/* Back */}
        <Reveal>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 border-t border-line pt-4"
          >
            <span
              aria-hidden
              className="inline-block transition-transform duration-500 ease-editorial group-hover:-translate-x-1"
            >
              &#8592;
            </span>
            <span className="link-underline label">All projects</span>
          </Link>
        </Reveal>

        {/* Title block */}
        <header className="mt-10 grid grid-cols-6 gap-x-6 gap-y-6 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-3">
            <div className="flex items-baseline gap-4 border-t border-line-strong pt-4">
              <span className="num text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="label">{project.category}</span>
            </div>
          </div>

          <div className="col-span-6 lg:col-span-9">
            <h1
              className="display display-wonk"
              style={{ fontSize: "clamp(2.75rem, 9vw, 8.5rem)" }}
            >
              <AnimatedText text={project.title} />
            </h1>
          </div>
        </header>

        {/* Generated banner */}
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden border border-line bg-paper-deep md:mt-16">
            <ProjectMark
              seed={project.slug}
              index={index}
              ratio="wide"
              className="h-auto w-full text-ink"
            />
          </div>
        </Reveal>

        {/* Tagline */}
        <div className="mt-12 grid grid-cols-6 gap-x-6 lg:grid-cols-12">
          <div className="col-span-6 lg:col-span-8 lg:col-start-4">
            <p
              className="display-medium"
              style={{ fontSize: "clamp(1.3rem, 2.9vw, 2.6rem)" }}
            >
              <AnimatedText text={project.tagline} stagger={0.02} />
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="mt-16 grid grid-cols-6 gap-x-6 gap-y-14 md:mt-24 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="col-span-6 lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-9">
              <div>
                <p className="label mb-3 border-t border-line-strong pt-4">
                  Year
                </p>
                <p className="serif text-lg">{project.year}</p>
              </div>
              <div>
                <p className="label mb-3 border-t border-line pt-4">Role</p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {project.role}
                </p>
              </div>
              <div>
                <p className="label mb-3 border-t border-line pt-4">Stack</p>
                <ul>
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="border-b border-line py-1.5 text-sm text-ink-soft"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              {project.links.length > 0 && (
                <div>
                  <p className="label mb-3 border-t border-line pt-4">Links</p>
                  <ul className="space-y-1.5">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline serif inline-flex items-center gap-2 text-lg"
                        >
                          {l.label}
                          <span aria-hidden>&#8599;</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          {/* Overview */}
          <div className="col-span-6 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <p className="label mb-8 border-t border-line-strong pt-4">
                Overview
              </p>
            </Reveal>
            {project.overview.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={`text-ink-soft ${
                    i === 0 ? "dropcap" : "mt-6"
                  }`}
                  style={{ fontSize: "clamp(1rem, 1.15vw, 1.15rem)" }}
                >
                  {p}
                </p>
              </Reveal>
            ))}

            {/* Highlights */}
            <Reveal>
              <p className="label mb-8 mt-20 border-t border-line-strong pt-4">
                Highlights
              </p>
            </Reveal>
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <Reveal as="li" key={i} delay={(i % 2) * 0.06}>
                  <div className="border-t border-line py-5">
                    <span className="num text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {h}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* Next project */}
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-24 grid grid-cols-6 items-end gap-x-6 gap-y-6 border-t border-line-strong py-14 md:mt-32 lg:grid-cols-12"
        >
          <div className="col-span-6 lg:col-span-3">
            <span className="label">Next project</span>
          </div>
          <div className="col-span-6 lg:col-span-6">
            <span
              className="display-medium flex items-center gap-5"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              {next.title}
              <span
                aria-hidden
                className="text-[0.5em] transition-transform duration-700 ease-editorial group-hover:translate-x-4"
              >
                &#8594;
              </span>
            </span>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <div className="ml-auto max-w-[200px] opacity-70 transition-opacity duration-500 group-hover:opacity-100">
              <ProjectMark
                seed={next.slug}
                index={(index + 1) % projects.length}
                ratio="wide"
                className="h-auto w-full text-ink"
              />
            </div>
          </div>
        </Link>
      </div>
    </article>
  );
}
