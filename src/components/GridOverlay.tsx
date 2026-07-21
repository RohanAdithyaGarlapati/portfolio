// Visible column structure, the way a print grid shows through the page.
export default function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden>
      <div className="grid-overlay-inner">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`grid-overlay-col ${i >= 6 ? "hidden lg:block" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
