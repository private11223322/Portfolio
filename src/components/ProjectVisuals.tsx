import { motion, useReducedMotion } from "framer-motion";
import type { VisualKind } from "@/data/projects";
import { easeExpo, inView } from "@/lib/motion";

/**
 * Bespoke abstract SVG visuals — one language per project family.
 * All pure vector, no images, no 3D, no generic "AI" iconography.
 * Each is decorative; the meaning is always carried by adjacent text.
 */

const stroke = "var(--color-charcoal)";
const line = "var(--color-slate)";

export function ProjectVisual({
  kind,
  active = false,
  wide = false,
  className = "",
}: {
  kind: VisualKind;
  active?: boolean;
  /** wide frames get a canvas proportioned to them, so nothing letterboxes */
  wide?: boolean;
  className?: string;
}) {
  const map = {
    pipeline: <PipelineVisual active={active} wide={wide} />,
    series: <SeriesVisual active={active} wide={wide} />,
    decision: <DecisionVisual active={active} />,
    grid: <GridVisual active={active} />,
    vision: <VisionVisual active={active} />,
    agents: <AgentsVisual active={active} />,
  } as const;

  return (
    <div aria-hidden className={`relative h-full w-full ${className}`}>
      {map[kind]}
    </div>
  );
}

/* ---------------- 01 — property data → prediction ---------------- */

function PipelineVisual({ active, wide }: { active: boolean; wide: boolean }) {
  const reduced = useReducedMotion();
  // a skyline of housing-related values resolving into one predicted level
  const cols = [26, 44, 18, 62, 34, 52, 28, 70, 40, 58, 32, 48];
  const W = wide ? 460 : 320;
  const H = 200;
  const base = 152;
  const pad = 18;
  const step = (W - pad * 2) / cols.length;
  const barW = Math.min(14, step * 0.5);
  const marked = 7;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      {cols.map((h, i) => {
        const x = pad + i * step + (step - barW) / 2;
        return (
          <motion.rect
            key={i}
            x={x}
            y={base - h}
            width={barW}
            height={h}
            rx="1"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={inView.viewport}
            transition={{ duration: 1.1, delay: i * 0.05, ease: easeExpo }}
            fill={i === marked ? "var(--color-signal-dim)" : stroke}
            style={{
              transformOrigin: `${x + barW / 2}px ${base}px`,
              opacity: active ? (i === marked ? 1 : 0.9) : 0.7,
              transition: "opacity .6s",
            }}
          />
        );
      })}

      <line x1={pad - 4} y1={base + 0.5} x2={W - pad + 4} y2={base + 0.5} stroke={line} strokeWidth="1" />

      {/* the predicted level */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <line
          x1={pad}
          y1="76"
          x2={W - pad}
          y2="76"
          stroke="var(--color-signal)"
          strokeWidth="1"
          strokeDasharray="2 6"
          opacity={active ? 0.85 : 0.4}
          style={{ transition: "opacity .6s" }}
          className={active && !reduced ? "stream-dash" : ""}
        />
        <circle
          cx={pad + step * (marked + 0.5)}
          cy="76"
          r="3.2"
          fill="var(--color-signal)"
        />
      </motion.g>
    </svg>
  );
}

/* ---------------- 02 / 04 — time series ---------------- */

function SeriesVisual({ active, wide }: { active: boolean; wide: boolean }) {
  const reduced = useReducedMotion();
  const W = wide ? 460 : 320;
  const H = 200;
  const pad = 16;
  const n = 52;
  const split = Math.round(n * 0.66);

  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = pad + (i * (W - pad * 2)) / n;
    const y =
      104 +
      Math.sin(i * 0.38) * 21 +
      Math.sin(i * 0.15) * 13 +
      Math.cos(i * 0.77) * 6;
    pts.push([x, y]);
  }

  const path = (from: number, to: number) =>
    pts
      .slice(from, to)
      .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ");

  // a widening band around the estimate — variation, not a claim
  const fwd = pts.slice(split - 1);
  const band =
    fwd.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${(y - 4 - i * 0.7).toFixed(1)}`).join(" ") +
    " " +
    fwd
      .slice()
      .reverse()
      .map(([x, y], i, a) => `L${x.toFixed(1)} ${(y + 4 + (a.length - i) * 0.7).toFixed(1)}`)
      .join(" ") +
    " Z";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      {[46, 82, 118, 154].map((y) => (
        <line key={y} x1={pad} y1={y} x2={W - pad} y2={y} stroke={stroke} strokeWidth="1" opacity="0.55" />
      ))}

      <motion.path
        d={band}
        fill="var(--color-signal)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: active ? 0.14 : 0.07 }}
        viewport={inView.viewport}
        transition={{ duration: 1, delay: 0.6 }}
      />

      <motion.path
        d={path(0, split)}
        stroke="var(--color-bone-dim)"
        strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 1.8, ease: easeExpo }}
        style={{ opacity: active ? 1 : 0.75, transition: "opacity .6s" }}
      />

      <motion.path
        d={path(split - 1, pts.length)}
        stroke="var(--color-signal)"
        strokeWidth="1.4"
        strokeDasharray="3 4"
        className={active && !reduced ? "stream-dash" : ""}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 1.2, delay: 0.7, ease: easeExpo }}
      />

      <line
        x1={pts[split - 1][0]}
        y1="28"
        x2={pts[split - 1][0]}
        y2="172"
        stroke={line}
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <circle cx={pts[split - 1][0]} cy={pts[split - 1][1]} r="2.6" fill="var(--color-bone-dim)" />
    </svg>
  );
}

/* ---------------- 03 — order validation ---------------- */

function DecisionVisual({ active }: { active: boolean }) {
  const rows = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" fill="none">
      {/* incoming orders */}
      {rows.map((r) => {
        const y = 30 + r * 18;
        const flagged = r === 2 || r === 5;
        return (
          <motion.g
            key={r}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={inView.viewport}
            transition={{ duration: 0.8, delay: r * 0.06, ease: easeExpo }}
          >
            <rect x="16" y={y} width="58" height="9" rx="1" fill={stroke} opacity="0.8" />
            <line
              x1="80"
              y1={y + 4.5}
              x2="140"
              y2={y + 4.5}
              stroke={line}
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            {/* routed outcome */}
            <line
              x1="182"
              y1={y + 4.5}
              x2="248"
              y2={flagged ? 150 : 56}
              stroke={flagged ? "var(--color-ember)" : line}
              strokeWidth="1"
              opacity={flagged ? (active ? 0.75 : 0.4) : 0.35}
              style={{ transition: "opacity .6s" }}
            />
            <circle
              cx="252"
              cy={flagged ? 150 : 56}
              r="2"
              fill={flagged ? "var(--color-ember)" : "var(--color-signal)"}
              opacity={active ? 1 : 0.6}
              style={{ transition: "opacity .6s" }}
            />
          </motion.g>
        );
      })}

      {/* the assessor */}
      <motion.rect
        x="140"
        y="62"
        width="42"
        height="76"
        rx="2"
        stroke="var(--color-slate)"
        strokeWidth="1"
        fill="var(--color-surface)"
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 0.9, delay: 0.3, ease: easeExpo }}
        style={{ transformOrigin: "161px 100px" }}
      />
      <text
        x="161"
        y="103"
        fontSize="7"
        letterSpacing="1"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fill="var(--color-ash)"
      >
        ASSESS
      </text>

      <text x="264" y="59" fontSize="7" letterSpacing="1" fontFamily="var(--font-mono)" fill="var(--color-faint)">
        VALID
      </text>
      <text x="264" y="153" fontSize="7" letterSpacing="1" fontFamily="var(--font-mono)" fill="var(--color-faint)">
        REVIEW
      </text>
    </svg>
  );
}

/* ---------------- 05 — feature grid → estimate ---------------- */

function GridVisual({ active }: { active: boolean }) {
  const cells = Array.from({ length: 36 }, (_, i) => i);
  return (
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" fill="none">
      {cells.map((i) => {
        const col = i % 9;
        const row = Math.floor(i / 9);
        const weight = ((col * 7 + row * 13) % 10) / 10;
        return (
          <motion.rect
            key={i}
            x={22 + col * 20}
            y={44 + row * 20}
            width="13"
            height="13"
            rx="1"
            fill={weight > 0.72 ? "var(--color-signal-dim)" : stroke}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: active ? 0.4 + weight * 0.6 : 0.3 + weight * 0.4, scale: 1 }}
            viewport={inView.viewport}
            transition={{ duration: 0.6, delay: i * 0.012, ease: easeExpo }}
          />
        );
      })}

      <motion.line
        x1="212"
        y1="90"
        x2="266"
        y2="90"
        stroke={line}
        strokeWidth="1"
        strokeDasharray="2 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
      <motion.circle
        cx="280"
        cy="90"
        r="11"
        stroke="var(--color-signal)"
        strokeWidth="1"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 0.7, delay: 0.7, ease: easeExpo }}
        style={{ transformOrigin: "280px 90px" }}
      />
      <circle cx="280" cy="90" r="3" fill="var(--color-signal)" opacity={active ? 1 : 0.6} />
    </svg>
  );
}

/* ---------------- 06 — convolution ---------------- */

function VisionVisual({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" fill="none">
      {/* input plane */}
      <motion.g
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={inView.viewport}
        transition={{ duration: 0.9, ease: easeExpo }}
      >
        <rect x="20" y="52" width="76" height="76" stroke={line} strokeWidth="1" fill="var(--color-surface)" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={20 + (i % 4) * 19}
            y={52 + Math.floor(i / 4) * 19}
            width="19"
            height="19"
            fill="var(--color-charcoal)"
            opacity={((i * 5) % 7) / 12}
          />
        ))}
        {/* kernel */}
        <motion.rect
          x="20"
          y="52"
          width="38"
          height="38"
          stroke="var(--color-signal)"
          strokeWidth="1"
          fill="none"
          animate={
            active
              ? { x: [20, 58, 58, 20, 20], y: [52, 52, 90, 90, 52] }
              : { x: 20, y: 52 }
          }
          transition={{ duration: 6, repeat: active ? Infinity : 0, ease: "linear" }}
        />
      </motion.g>

      {/* feature stacks */}
      {[0, 1, 2].map((s) => (
        <motion.g
          key={s}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={inView.viewport}
          transition={{ duration: 0.8, delay: 0.25 + s * 0.14 }}
        >
          {[0, 1, 2].map((d) => (
            <rect
              key={d}
              x={126 + s * 42 + d * 4}
              y={66 - d * 4 + s * 6}
              width={44 - s * 8}
              height={44 - s * 8}
              stroke={stroke}
              strokeWidth="1"
              fill="var(--color-surface)"
              opacity={0.9 - d * 0.22}
            />
          ))}
        </motion.g>
      ))}

      {/* classification bars */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={inView.viewport}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x="272"
            y={64 + i * 14}
            width={i === 1 ? 30 : 12}
            height="6"
            rx="1"
            fill={i === 1 ? "var(--color-signal)" : stroke}
            opacity={i === 1 ? (active ? 1 : 0.7) : 0.6}
            style={{ transition: "opacity .6s" }}
          />
        ))}
      </motion.g>
    </svg>
  );
}

/* ---------------- 07 — the multi-agent system ---------------- */

export function AgentsVisual({
  active = false,
  large = false,
}: {
  active?: boolean;
  large?: boolean;
}) {
  const reduced = useReducedMotion();

  const nodes = {
    research: { x: 160, y: 20, label: "RESEARCH" },
    orchestrator: { x: 160, y: 68, label: "ORCHESTRATOR" },
    searcher: { x: 58, y: 124, label: "SEARCHER" },
    analyst: { x: 160, y: 124, label: "ANALYST" },
    checker: { x: 262, y: 124, label: "FACT CHECKER" },
    synthesis: { x: 160, y: 180, label: "SYNTHESIS" },
    report: { x: 160, y: 228, label: "REPORT" },
  };

  const edges: [keyof typeof nodes, keyof typeof nodes][] = [
    ["research", "orchestrator"],
    ["orchestrator", "searcher"],
    ["orchestrator", "analyst"],
    ["orchestrator", "checker"],
    ["searcher", "synthesis"],
    ["analyst", "synthesis"],
    ["checker", "synthesis"],
    ["synthesis", "report"],
  ];

  const agentKeys = ["searcher", "analyst", "checker"] as const;

  return (
    <svg
      viewBox="0 0 320 252"
      className="absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden
    >
      {edges.map(([a, b], i) => {
        const p = nodes[a];
        const q = nodes[b];
        const mid = (p.y + q.y) / 2;
        const d =
          p.x === q.x
            ? `M${p.x} ${p.y + 8} L${q.x} ${q.y - 8}`
            : `M${p.x} ${p.y + 8} C${p.x} ${mid}, ${q.x} ${mid}, ${q.x} ${q.y - 8}`;
        return (
          <motion.path
            key={i}
            d={d}
            stroke={active ? "var(--color-signal-dim)" : line}
            strokeWidth="1"
            className={active && !reduced ? "stream-dash" : ""}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={inView.viewport}
            transition={{ duration: 1.2, delay: i * 0.08, ease: easeExpo }}
            style={{ transition: "stroke .6s" }}
          />
        );
      })}

      {Object.entries(nodes).map(([key, n], i) => {
        const isAgent = (agentKeys as readonly string[]).includes(key);
        const isCore = key === "orchestrator" || key === "synthesis";
        return (
          <motion.g
            key={key}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView.viewport}
            transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: easeExpo }}
          >
            {isCore ? (
              <rect
                x={n.x - 52}
                y={n.y - 9}
                width="104"
                height="18"
                rx="1"
                stroke={active ? "var(--color-signal)" : "var(--color-slate)"}
                strokeWidth="1"
                fill="var(--color-surface)"
                style={{ transition: "stroke .6s" }}
              />
            ) : (
              <circle
                cx={n.x}
                cy={n.y}
                r="3"
                fill={isAgent ? "var(--color-signal)" : "var(--color-bone-dim)"}
                opacity={isAgent ? 0.9 : 0.75}
                className={isAgent && active && !reduced ? "pulse-dot" : ""}
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              />
            )}

            {/* labels are the point of this diagram, so they stay in the SVG
                — sized in user units and never scaled non-uniformly */}
            <text
              x={n.x}
              y={isCore ? n.y + 3 : n.y + 15}
              fontSize={large ? 8 : 7.2}
              letterSpacing="1.1"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fill={
                isCore
                  ? "var(--color-bone-dim)"
                  : isAgent
                    ? "var(--color-ash)"
                    : "var(--color-faint)"
              }
            >
              {n.label}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
