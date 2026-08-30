import type { Project } from "@/lib/data";

const wrap = "w-full h-full";
const stroke = "rgba(255,255,255,0.16)";
const strokeDim = "rgba(255,255,255,0.09)";
const accent = "#4C7DFF";
const muted = "#5C5F68";

function HotCornerVisual() {
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      {/* screen frame */}
      <rect x="24" y="20" width="352" height="220" rx="8" fill="none" stroke={stroke} />
      <rect x="24" y="20" width="352" height="34" fill="rgba(255,255,255,0.03)" />
      <circle cx="42" cy="37" r="3" fill={muted} />
      <circle cx="54" cy="37" r="3" fill={muted} />
      <circle cx="66" cy="37" r="3" fill={muted} />

      {/* seat grid */}
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 9 }).map((_, col) => {
          const selected = (row === 2 && col > 2 && col < 6) || (row === 3 && col > 2 && col < 6);
          return (
            <rect
              key={`${row}-${col}`}
              x={50 + col * 20}
              y={70 + row * 18}
              width="14"
              height="12"
              rx="2"
              fill={selected ? accent : "rgba(255,255,255,0.06)"}
              stroke={selected ? accent : strokeDim}
            />
          );
        })
      )}

      {/* ticket / booking summary card */}
      <rect x="270" y="70" width="86" height="100" rx="6" fill="rgba(76,125,255,0.06)" stroke="rgba(76,125,255,0.3)" />
      <text x="282" y="92" fontSize="9" fontFamily="monospace" fill="#9497A1">BOOKING</text>
      <line x1="282" y1="102" x2="344" y2="102" stroke={strokeDim} />
      <text x="282" y="118" fontSize="8" fontFamily="monospace" fill="#5C5F68">4 seats</text>
      <text x="282" y="132" fontSize="8" fontFamily="monospace" fill="#5C5F68">Stripe: paid</text>
      <rect x="282" y="142" width="52" height="16" rx="3" fill={accent} opacity="0.85" />
      <text x="292" y="153" fontSize="8" fontFamily="monospace" fill="#08090B">confirm</text>

      {/* watch-together / socket signal */}
      <g stroke={accent} opacity="0.6">
        <circle cx="313" cy="210" r="4" fill={accent} />
        <circle cx="313" cy="210" r="10" fill="none">
          <animate attributeName="r" values="6;16;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>
      <text x="330" y="214" fontSize="8" fontFamily="monospace" fill="#5C5F68">live room</text>
    </svg>
  );
}

function BTPVisual() {
  const ecgPoints = "10,120 30,120 40,90 50,150 60,60 70,120 90,120 100,110 110,130 130,120 380,120";
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      {/* ECG waveform */}
      <polyline points={ecgPoints} fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8" />
      <text x="10" y="40" fontSize="9" fontFamily="monospace" fill="#5C5F68">PTB-XL / ECG</text>

      {/* arrow */}
      <line x1="120" y1="150" x2="150" y2="150" stroke={stroke} markerEnd="url(#arrow)" />

      {/* CNN layers */}
      <g>
        {[160, 185, 210, 235].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={140 - i * 4}
            width="16"
            height={70 + i * 8}
            fill="rgba(76,125,255,0.08)"
            stroke="rgba(76,125,255,0.35)"
          />
        ))}
      </g>
      <text x="165" y="230" fontSize="8" fontFamily="monospace" fill="#5C5F68">CNN</text>

      {/* matrix -> SVD */}
      <line x1="262" y1="150" x2="285" y2="150" stroke={stroke} />
      <g stroke={stroke} fill="none">
        <path d="M292 110 L286 110 L286 190 L292 190" />
        <path d="M336 110 L342 110 L342 190 L336 190" />
      </g>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 4 }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={300 + c * 12}
            cy={125 + r * 15}
            r="1.6"
            fill={r === c ? accent : "rgba(255,255,255,0.18)"}
          />
        ))
      )}
      <text x="288" y="205" fontSize="8" fontFamily="monospace" fill="#5C5F68">SVD (Σ)</text>

      <line x1="350" y1="150" x2="372" y2="150" stroke={stroke} />
      <rect x="372" y="130" width="16" height="40" fill="rgba(76,125,255,0.15)" stroke={accent} />

      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={stroke} />
        </marker>
      </defs>
    </svg>
  );
}

function GreenLedgerVisual() {
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      {/* renewable source */}
      <g>
        <line x1="50" y1="60" x2="50" y2="120" stroke={stroke} />
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1="50"
            y1="60"
            x2={50 + Math.cos((i * 120 * Math.PI) / 180) * 26}
            y2={60 + Math.sin((i * 120 * Math.PI) / 180) * 26}
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ transformOrigin: "50px 60px" }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 50 60"
              to="360 50 60"
              dur="9s"
              repeatCount="indefinite"
            />
          </line>
        ))}
        <text x="24" y="145" fontSize="8" fontFamily="monospace" fill="#5C5F68">turbine</text>
      </g>

      {/* IoT signal */}
      <line x1="80" y1="120" x2="140" y2="120" stroke={strokeDim} />
      <rect x="140" y="105" width="30" height="30" rx="4" fill="rgba(255,255,255,0.04)" stroke={stroke} />
      <text x="144" y="152" fontSize="8" fontFamily="monospace" fill="#5C5F68">IoT meter</text>

      {/* carbon credit token */}
      <line x1="170" y1="120" x2="220" y2="120" stroke={strokeDim} />
      <circle cx="240" cy="120" r="20" fill="rgba(76,125,255,0.08)" stroke={accent} />
      <text x="231" y="124" fontSize="9" fontFamily="monospace" fill={accent}>CC</text>

      {/* blockchain nodes */}
      <g>
        {[
          [300, 70],
          [340, 110],
          [300, 150],
          [340, 190],
        ].map(([x, y], i, arr) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="rgba(255,255,255,0.1)" stroke={stroke} />
            {i < arr.length - 1 && (
              <line x1={x} y1={y} x2={arr[i + 1][0]} y2={arr[i + 1][1]} stroke={strokeDim} />
            )}
          </g>
        ))}
        <line x1="260" y1="120" x2="300" y2="70" stroke={strokeDim} />
        <line x1="260" y1="120" x2="300" y2="150" stroke={strokeDim} />
      </g>
      <text x="292" y="215" fontSize="8" fontFamily="monospace" fill="#5C5F68">marketplace</text>
    </svg>
  );
}

function Xv6Visual() {
  const procs = [
    { label: "P0", ready: true },
    { label: "P1", ready: true },
    { label: "P2", ready: false },
    { label: "P3", ready: true },
  ];
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      <circle cx="200" cy="130" r="34" fill="rgba(76,125,255,0.08)" stroke={accent} />
      <text x="178" y="126" fontSize="9" fontFamily="monospace" fill={accent}>sched</text>
      <text x="170" y="140" fontSize="7" fontFamily="monospace" fill="#5C5F68">round-robin</text>

      {procs.map((p, i) => {
        const angle = (i / procs.length) * Math.PI * 2 - Math.PI / 2;
        const x = 200 + Math.cos(angle) * 100;
        const y = 130 + Math.sin(angle) * 90;
        return (
          <g key={p.label}>
            <line x1="200" y1="130" x2={x} y2={y} stroke={strokeDim} />
            <rect
              x={x - 20}
              y={y - 14}
              width="40"
              height="28"
              rx="4"
              fill={p.ready ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)"}
              stroke={p.ready ? stroke : strokeDim}
            />
            <text x={x - 11} y={y + 5} fontSize="10" fontFamily="monospace" fill="#9497A1">
              {p.label}
            </text>
          </g>
        );
      })}

      <text x="150" y="250" fontSize="8" fontFamily="monospace" fill="#5C5F68">
        xv6 · RISC-V · copy-on-write fork
      </text>
    </svg>
  );
}

function CBSVisual() {
  const size = 7;
  const cell = 26;
  const offX = 60;
  const offY = 40;
  const agents = [
    { x: 0, y: 0, path: [[0, 0], [1, 0], [2, 0], [2, 1]] },
    { x: 4, y: 3, path: [[4, 3], [3, 3], [2, 2], [2, 1]] },
  ];
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      {Array.from({ length: size + 1 }).map((_, i) => (
        <g key={i}>
          <line x1={offX + i * cell} y1={offY} x2={offX + i * cell} y2={offY + size * cell} stroke={strokeDim} />
          <line x1={offX} y1={offY + i * cell} x2={offX + size * cell} y2={offY + i * cell} stroke={strokeDim} />
        </g>
      ))}
      {agents.map((a, ai) => (
        <g key={ai}>
          <polyline
            points={a.path.map(([x, y]) => `${offX + x * cell + cell / 2},${offY + y * cell + cell / 2}`).join(" ")}
            fill="none"
            stroke={ai === 0 ? accent : "#9497A1"}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle
            cx={offX + a.x * cell + cell / 2}
            cy={offY + a.y * cell + cell / 2}
            r="6"
            fill={ai === 0 ? accent : "#9497A1"}
          />
        </g>
      ))}
      {/* conflict marker */}
      <circle cx={offX + 2 * cell + cell / 2} cy={offY + 1 * cell + cell / 2} r="10" fill="none" stroke="#ef4444" strokeOpacity="0.6" strokeWidth="1.5" />
      <text x={offX + 2 * cell - 6} y={offY - 10} fontSize="8" fontFamily="monospace" fill="#5C5F68">conflict</text>
      <text x="255" y="60" fontSize="8" fontFamily="monospace" fill="#5C5F68">constraint tree</text>
      <g stroke={strokeDim} fill="none">
        <circle cx="290" cy="90" r="10" />
        <line x1="290" y1="100" x2="270" y2="130" />
        <line x1="290" y1="100" x2="310" y2="130" />
        <circle cx="270" cy="140" r="9" />
        <circle cx="310" cy="140" r="9" stroke={accent} />
      </g>
    </svg>
  );
}

function YoloVisual() {
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      <rect x="30" y="30" width="340" height="200" fill="rgba(255,255,255,0.02)" stroke={strokeDim} />
      {/* rows suggesting crop furrows */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1="30" y1={60 + i * 30} x2="370" y2={60 + i * 30} stroke="rgba(255,255,255,0.05)" />
      ))}
      {/* detection boxes */}
      {[
        { x: 70, y: 70, w: 34, h: 28, label: "crop" },
        { x: 180, y: 110, w: 30, h: 26, label: "weed" },
        { x: 260, y: 160, w: 32, h: 24, label: "weed" },
        { x: 110, y: 170, w: 30, h: 26, label: "crop" },
      ].map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            fill="none"
            stroke={b.label === "weed" ? accent : "#9497A1"}
            strokeWidth="1.5"
          />
          <text x={b.x} y={b.y - 4} fontSize="7" fontFamily="monospace" fill={b.label === "weed" ? accent : "#9497A1"}>
            {b.label}
          </text>
        </g>
      ))}
      <text x="140" y="250" fontSize="8" fontFamily="monospace" fill="#5C5F68">
        YOLOv9 · pseudo-labelling
      </text>
    </svg>
  );
}

function FraudVisual() {
  const points = Array.from({ length: 26 }).map((_, i) => ({
    x: 30 + i * 13,
    y: 130 + Math.sin(i * 0.9) * 30 + (i === 12 ? -55 : 0) + (i === 20 ? 50 : 0),
    anomaly: i === 12 || i === 20,
  }));
  return (
    <svg viewBox="0 0 400 260" className={wrap} role="presentation">
      <line x1="20" y1="220" x2="380" y2="220" stroke={strokeDim} />
      <line x1="20" y1="30" x2="20" y2="220" stroke={strokeDim} />
      <polyline
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.anomaly ? 5 : 2}
          fill={p.anomaly ? accent : "#5C5F68"}
        />
      ))}
      {points
        .filter((p) => p.anomaly)
        .map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="12" fill="none" stroke={accent} opacity="0.5">
            <animate attributeName="r" values="10;18;10" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.5s" repeatCount="indefinite" />
          </circle>
        ))}
      <text x="150" y="245" fontSize="8" fontFamily="monospace" fill="#5C5F68">
        transaction stream · anomaly flags
      </text>
    </svg>
  );
}

const visuals: Record<Project["visual"], () => React.ReactElement> = {
  hotcorner: HotCornerVisual,
  btp: BTPVisual,
  greenledger: GreenLedgerVisual,
  xv6: Xv6Visual,
  cbs: CBSVisual,
  yolo: YoloVisual,
  fraud: FraudVisual,
};

export default function ProjectVisual({ type }: { type: Project["visual"] }) {
  const Visual = visuals[type];
  return (
    <div className="w-full h-full flex items-center justify-center bg-bg-elevated" aria-hidden="true">
      <Visual />
    </div>
  );
}
