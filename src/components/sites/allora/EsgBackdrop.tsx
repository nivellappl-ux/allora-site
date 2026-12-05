// Fixed background layer with very faint ESG motifs: energy grid, carbon/data waves,
// leaf outlines and drifting seeds. Pure SVG + CSS (no JS), behind all content.

// Deterministic seed positions (no randomness, so server and client render the same).
const SEEDS = [
  [6, 4, 2.2, 0], [14, 7, 1.6, 6], [22, 3, 2.6, 12], [31, 8, 1.8, 3], [39, 5, 2.4, 15],
  [47, 9, 1.5, 9], [55, 4, 2.2, 18], [63, 7, 1.9, 1], [71, 3, 2.8, 11], [79, 8, 1.6, 7],
  [87, 5, 2.3, 16], [94, 9, 1.7, 4], [10, 6, 1.5, 20], [27, 4, 2, 23], [51, 6, 1.6, 26],
  [68, 5, 2.1, 22], [84, 7, 1.8, 28], [36, 9, 2.5, 30],
] as const;

const NODES = [
  [240, 180], [600, 120], [960, 300], [1320, 180], [360, 540], [840, 660], [1200, 600], [120, 780], [720, 420],
] as const;

function Leaf({ x, y, s, r, cls }: { x: number; y: number; s: number; r: number; cls: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className={cls}>
        <path d="M0 0C30-46 92-62 150-58 140 6 92 50 0 0Z" />
        <path d="M0 0C46-20 92-36 150-58" />
        <path d="M40-16 52-44M76-28 92-50M108-38 118-56M58-22 72-2M96-34 110-12" />
      </g>
    </g>
  );
}

export function EsgBackdrop() {
  return (
    <div className="esg-backdrop" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        {/* energy grid */}
        <g className="esg-grid">
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={i * 120} y1="0" x2={i * 120} y2="900" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 120 + 60} x2="1440" y2={i * 120 + 60} />
          ))}
        </g>
        <g className="esg-nodes">
          {NODES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" style={{ animationDelay: `${i * 1.3}s` }} />
          ))}
        </g>
        {/* carbon / data waves */}
        <g className="esg-waves">
          <path className="esg-wave is-1" d="M0 640Q180 580 360 640T720 640T1080 640T1440 640T1800 640T2160 640T2520 640T2880 640" />
          <path className="esg-wave is-2" d="M0 700Q240 650 480 700T960 700T1440 700T1920 700T2400 700T2880 700" />
          <path className="esg-wave is-3" d="M0 760Q120 730 240 760T480 760T720 760T960 760T1200 760T1440 760T1680 760T1920 760T2160 760T2400 760T2640 760T2880 760" />
        </g>
        {/* leaf lines */}
        <Leaf x={1120} y={210} s={1.4} r={-12} cls="esg-leaf is-1" />
        <Leaf x={140} y={430} s={1} r={24} cls="esg-leaf is-2" />
        <Leaf x={980} y={830} s={0.8} r={-40} cls="esg-leaf is-3" />
        <Leaf x={520} y={150} s={0.7} r={8} cls="esg-leaf is-4" />
      </svg>
      {/* seeds drift upwards */}
      <div className="esg-seeds">
        {SEEDS.map(([left, dur, size, delay], i) => (
          <span
            key={i}
            style={{
              left: `${left}%`,
              width: `${size * 2}px`,
              height: `${size * 2}px`,
              animationDuration: `${dur * 4 + 14}s`,
              animationDelay: `-${delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
