const words = [
  "Machine Learning",
  "Predictive Analytics",
  "Forecasting",
  "MLOps",
  "Data Engineering",
  "NLP",
  "Experimentation",
  "Visualization",
];

export default function Marquee() {
  const line = [...words, ...words];
  return (
    <section className="relative z-10 select-none overflow-hidden border-y border-line py-5 md:py-7">
      <div className="marquee-track">
        {line.map((w, i) => (
          <span key={i} className="flex items-center">
            <span
              className="display-medium px-6 md:px-10"
              style={{ fontSize: "clamp(1.5rem, 3.2vw, 3rem)" }}
            >
              {w}
            </span>
            <span
              className="h-1.5 w-1.5 flex-none rounded-full"
              style={{ background: "var(--accent)" }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}
