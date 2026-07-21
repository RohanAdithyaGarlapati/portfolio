import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="display text-[18vw] leading-none md:text-[10vw]">
        Not found
      </h1>
      <p className="mt-6 max-w-md text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300 hover:bg-ink hover:text-paper"
      >
        Back home
      </Link>
    </section>
  );
}
