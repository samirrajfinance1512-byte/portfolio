"use client";

const nodes = [
  { x: 60, y: 80 },
  { x: 190, y: 40 },
  { x: 260, y: 140 },
  { x: 130, y: 190 },
  { x: 320, y: 70 },
  { x: 350, y: 220 },
  { x: 40, y: 250 },
  { x: 220, y: 260 },
];

const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 4],
  [1, 3],
  [3, 6],
  [3, 7],
  [2, 5],
  [4, 5],
];

export default function HeroVisual() {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto select-none" aria-hidden="true">
      <svg
        viewBox="0 0 400 320"
        className="w-full h-full overflow-visible"
        role="presentation"
      >
        <defs>
          <linearGradient id="fade-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4C7DFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#4C7DFF" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* coordinate grid */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="320" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 53.3} x2="400" y2={i * 53.3} />
          ))}
        </g>

        {/* axes */}
        <line x1="0" y1="290" x2="400" y2="290" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="20" y1="0" x2="20" y2="320" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

        {/* graph edges */}
        <g strokeWidth="1">
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="url(#fade-edge)"
              className="hero-edge"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
        </g>

        {/* nodes */}
        <g>
          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={i % 3 === 0 ? 4 : 2.5}
              fill={i % 3 === 0 ? "#4C7DFF" : "#8B90A1"}
              className="hero-node"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </g>

        {/* faint mathematical notation */}
        <g className="font-mono fill-current text-text-tertiary" opacity="0.5">
          <text x="290" y="270" fontSize="13">∇f(x)</text>
          <text x="30" y="45" fontSize="13">Σ</text>
          <text x="160" y="300" fontSize="11">A ∈ ℝⁿˣᵐ</text>
        </g>
      </svg>

      <style>{`
        .hero-node {
          animation: hero-drift 7s ease-in-out infinite;
        }
        .hero-edge {
          animation: hero-pulse 6s ease-in-out infinite;
        }
        @keyframes hero-drift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(2px, -3px); }
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.9; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-node, .hero-edge { animation: none; }
        }
      `}</style>
    </div>
  );
}
