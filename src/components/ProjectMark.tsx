// -----------------------------------------------------------------------------
// PROJECT MARK
// -----------------------------------------------------------------------------
// A deterministic abstract composition generated from the project slug. There
// are no photographs in this portfolio, so each project gets its own geometric
// mark in the Swiss tradition. The same slug always produces the same artwork,
// and a new project automatically receives a distinct one.
// -----------------------------------------------------------------------------

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ProjectMark({
  seed,
  index = 0,
  ratio = "portrait",
  className = "",
}: {
  seed: string;
  /** Position in the projects list. Selects the compositional archetype. */
  index?: number;
  ratio?: "portrait" | "wide";
  className?: string;
}) {
  const w = ratio === "wide" ? 1400 : 600;
  const h = ratio === "wide" ? 460 : 780;
  const r = rng(hash(seed));
  // Archetype cycles by position so neighbouring projects never share a form.
  // There are eleven archetypes, so with sixteen projects most forms appear once.
  // The slug hash drives every parameter inside the archetype, so two projects
  // on the same archetype still look entirely different.
  const archetype = index % 11;
  // With more projects than archetypes the cycle wraps. Mirroring every other
  // cycle keeps a wrapped pair visually distinct rather than near-identical.
  const cycle = Math.floor(index / 11);
  const mirrored = cycle % 2 === 1;

  const ink = "currentColor";
  const accent = "var(--accent)";
  const pad = ratio === "wide" ? 70 : 60;
  const iw = w - pad * 2;
  const ih = h - pad * 2;

  const nodes: JSX.Element[] = [];

  if (archetype === 0) {
    // Concentric rings with one solid accent disc.
    const cx = pad + iw * (0.36 + r() * 0.28);
    const cy = pad + ih * (0.4 + r() * 0.2);
    const rings = 6 + Math.floor(r() * 3);
    const max = Math.min(iw, ih) * 0.46;
    for (let i = 0; i < rings; i++) {
      nodes.push(
        <circle
          key={`c${i}`}
          cx={cx}
          cy={cy}
          r={max * ((i + 1) / rings)}
          fill="none"
          stroke={ink}
          strokeWidth={1.1}
          opacity={0.85}
        />
      );
    }
    nodes.push(
      <circle
        key="acc"
        cx={cx + max * 0.52}
        cy={cy - max * 0.5}
        r={Math.min(iw, ih) * 0.075}
        fill={accent}
      />
    );
    nodes.push(
      <line key="ln" x1={pad} y1={cy + max + 46} x2={w - pad} y2={cy + max + 46} stroke={ink} strokeWidth={1.1} />
    );
  } else if (archetype === 1) {
    // Stacked measure bars.
    const bars = 8 + Math.floor(r() * 4);
    const gap = ih / bars;
    const accentIdx = Math.floor(r() * bars);
    for (let i = 0; i < bars; i++) {
      const bw = iw * (0.22 + r() * 0.78);
      nodes.push(
        <rect
          key={`b${i}`}
          x={pad}
          y={pad + i * gap}
          width={bw}
          height={Math.max(2, gap * 0.34)}
          fill={i === accentIdx ? accent : ink}
          opacity={i === accentIdx ? 1 : 0.88}
        />
      );
    }
  } else if (archetype === 2) {
    // Dot matrix with an accent block.
    const cols = 9;
    const rows = ratio === "wide" ? 6 : 12;
    const dx = iw / (cols - 1);
    const dy = ih / (rows - 1);
    const bx = Math.floor(r() * (cols - 3));
    const by = Math.floor(r() * (rows - 3));
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const inBlock = x >= bx && x < bx + 3 && y >= by && y < by + 3;
        nodes.push(
          <circle
            key={`d${x}-${y}`}
            cx={pad + x * dx}
            cy={pad + y * dy}
            r={inBlock ? 6.5 : 3}
            fill={inBlock ? accent : ink}
            opacity={inBlock ? 1 : 0.7}
          />
        );
      }
    }
  } else if (archetype === 3) {
    // Diagonal rule field cut by a solid wedge.
    const count = 22;
    const step = (iw + ih) / count;
    for (let i = 0; i < count; i++) {
      const o = i * step;
      nodes.push(
        <line
          key={`dg${i}`}
          x1={pad + o}
          y1={pad}
          x2={pad + o - ih}
          y2={pad + ih}
          stroke={ink}
          strokeWidth={1}
          opacity={0.55}
        />
      );
    }
    const tx = pad + iw * (0.3 + r() * 0.3);
    const ty = pad + ih * (0.45 + r() * 0.2);
    nodes.push(
      <polygon
        key="wedge"
        points={`${tx},${ty} ${tx + iw * 0.3},${ty} ${tx},${ty + ih * 0.26}`}
        fill={accent}
      />
    );
    nodes.push(
      <rect key="fr" x={pad} y={pad} width={iw} height={ih} fill="none" stroke={ink} strokeWidth={1.2} />
    );
  } else if (archetype === 4) {
    // Quarter arcs rotating around a corner.
    const cx = pad + (r() > 0.5 ? 0 : iw);
    const cy = pad + ih;
    const arcs = 7;
    const max = Math.min(iw, ih) * 0.95;
    for (let i = 0; i < arcs; i++) {
      const rad = max * ((i + 1) / arcs);
      const sweepX = cx === pad ? cx + rad : cx - rad;
      nodes.push(
        <path
          key={`a${i}`}
          d={`M ${sweepX} ${cy} A ${rad} ${rad} 0 0 ${cx === pad ? 0 : 1} ${cx} ${cy - rad}`}
          fill="none"
          stroke={i === arcs - 2 ? accent : ink}
          strokeWidth={i === arcs - 2 ? 4 : 1.1}
        />
      );
    }
    nodes.push(
      <line key="base" x1={pad} y1={cy} x2={w - pad} y2={cy} stroke={ink} strokeWidth={1.2} />
    );
  } else if (archetype === 5) {
    // Sunburst of radiating lines with one accent ray.
    const cx = pad + iw * (0.28 + r() * 0.44);
    const cy = pad + ih * (0.5 + r() * 0.2);
    const rays = 26 + Math.floor(r() * 10);
    const len = Math.min(iw, ih) * 0.62;
    const accentRay = Math.floor(r() * rays);
    for (let i = 0; i < rays; i++) {
      const ang = (Math.PI * 2 * i) / rays;
      nodes.push(
        <line
          key={`sb${i}`}
          x1={cx}
          y1={cy}
          x2={cx + Math.cos(ang) * len}
          y2={cy + Math.sin(ang) * len}
          stroke={i === accentRay ? accent : ink}
          strokeWidth={i === accentRay ? 4 : 1}
          opacity={i === accentRay ? 1 : 0.6}
        />
      );
    }
    nodes.push(
      <circle key="hub" cx={cx} cy={cy} r={Math.min(iw, ih) * 0.05} fill={ink} />
    );
  } else if (archetype === 6) {
    // Grid of plus marks with one accent cell behind.
    const cols = 8;
    const rows = ratio === "wide" ? 4 : 9;
    const dx = iw / (cols - 1);
    const dy = ih / (rows - 1);
    const ax = Math.floor(r() * cols);
    const ay = Math.floor(r() * rows);
    const arm = Math.min(dx, dy) * 0.26;
    nodes.push(
      <rect
        key="acell"
        x={pad + ax * dx - arm * 1.9}
        y={pad + ay * dy - arm * 1.9}
        width={arm * 3.8}
        height={arm * 3.8}
        fill={accent}
      />
    );
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const px = pad + x * dx;
        const py = pad + y * dy;
        nodes.push(
          <g key={`p${x}-${y}`} stroke={ink} strokeWidth={1.2} opacity={0.85}>
            <line x1={px - arm} y1={py} x2={px + arm} y2={py} />
            <line x1={px} y1={py - arm} x2={px} y2={py + arm} />
          </g>
        );
      }
    }
  } else if (archetype === 7) {
    // Descending stepped blocks.
    const steps = 6 + Math.floor(r() * 3);
    const sw = iw / steps;
    const accentStep = Math.floor(r() * steps);
    for (let i = 0; i < steps; i++) {
      const bh = ih * ((i + 1) / steps);
      nodes.push(
        <rect
          key={`st${i}`}
          x={pad + i * sw}
          y={pad + ih - bh}
          width={sw * 0.82}
          height={bh}
          fill={i === accentStep ? accent : "none"}
          stroke={ink}
          strokeWidth={1.2}
        />
      );
    }
  } else if (archetype === 8) {
    // Half-tone field: dot radius grows across the composition.
    const cols = 12;
    const rows = ratio === "wide" ? 5 : 11;
    const dx = iw / (cols - 1);
    const dy = ih / (rows - 1);
    const flip = r() > 0.5;
    const accentCol = Math.floor(r() * cols);
    const maxR = Math.min(dx, dy) * 0.44;
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const t = flip ? 1 - x / (cols - 1) : x / (cols - 1);
        nodes.push(
          <circle
            key={`h${x}-${y}`}
            cx={pad + x * dx}
            cy={pad + y * dy}
            r={Math.max(1, maxR * t)}
            fill={x === accentCol ? accent : ink}
            opacity={x === accentCol ? 1 : 0.8}
          />
        );
      }
    }
  } else if (archetype === 9) {
    // Offset split rule field with a solid accent bar.
    const lines = 14 + Math.floor(r() * 6);
    const gap = ih / lines;
    const split = 0.3 + r() * 0.4;
    const accentLine = Math.floor(r() * lines);
    for (let i = 0; i < lines; i++) {
      const y = pad + i * gap;
      const cut = pad + iw * split + (r() - 0.5) * iw * 0.22;
      nodes.push(
        <line key={`l1${i}`} x1={pad} y1={y} x2={cut} y2={y} stroke={ink} strokeWidth={1.1} opacity={0.85} />
      );
      nodes.push(
        <line
          key={`l2${i}`}
          x1={cut + iw * 0.05}
          y1={y}
          x2={w - pad}
          y2={y}
          stroke={i === accentLine ? accent : ink}
          strokeWidth={i === accentLine ? 5 : 1.1}
          opacity={i === accentLine ? 1 : 0.5}
        />
      );
    }
  } else {
    // Nested rectangles with an offset accent square.
    const steps = 6 + Math.floor(r() * 3);
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      nodes.push(
        <rect
          key={`r${i}`}
          x={pad + (iw * t) / 2}
          y={pad + (ih * t) / 2}
          width={iw * (1 - t)}
          height={ih * (1 - t)}
          fill="none"
          stroke={ink}
          strokeWidth={1.1}
          opacity={0.9}
        />
      );
    }
    const s = Math.min(iw, ih) * 0.16;
    nodes.push(
      <rect
        key="acc"
        x={pad + iw * (0.1 + r() * 0.6)}
        y={pad + ih * (0.1 + r() * 0.6)}
        width={s}
        height={s}
        fill={accent}
      />
    );
  }

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      role="img"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <g transform={mirrored ? `translate(${w},0) scale(-1,1)` : undefined}>
        {nodes}
      </g>
    </svg>
  );
}
