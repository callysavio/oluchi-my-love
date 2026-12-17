import { useMemo } from "react";

const COLORS = ["#e8b04a", "#f6d98a", "#ffffff", "#f4b6c2", "#ee7f72", "#b9a3e3", "#8fd0da", "#3aa56b"];

// Small seeded random generator so the pieces are stable between renders.
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Confetti shower. Put it inside a `position: relative` container.
 * `fire` is a number: 0 = nothing, and every time it increases the shower plays again.
 * Never blocks taps; hidden for visitors who prefer reduced motion.
 */
export default function Confetti({ fire = 0, count = 60 }) {
  const pieces = useMemo(() => {
    const r = rng(count * 13 + 5);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      style: {
        "--x": `${r() * 100}%`,
        "--dx": `${(r() - 0.5) * 180}px`,
        "--rot": `${360 + r() * 720}deg`,
        "--dur": `${3.4 + r() * 2.8}s`,
        "--delay": `${r() * 1.2}s`,
        "--w": `${6 + r() * 7}px`,
        "--h": `${8 + r() * 10}px`,
        "--c": COLORS[i % COLORS.length],
        "--r": r() < 0.35 ? "50%" : "2px",
      },
    }));
  }, [count]);

  if (!fire) return null;

  return (
    <div key={fire} className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <i key={p.id} style={p.style} />
      ))}
    </div>
  );
}