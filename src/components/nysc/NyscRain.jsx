import { useEffect, useMemo, useState } from "react";
import { PartyPopper } from "lucide-react";
import useSectionState from "../../hooks/useSectionState";

// No pure white: it would vanish on the ivory background.
const COLORS = ["#e8b04a", "#f6d98a", "#f4b6c2", "#ee7f72", "#b9a3e3", "#8fd0da", "#3aa56b"];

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
 * Gentle, endless confetti that only falls while the NYSC section is on screen.
 * - small and sparse, so reading is never disturbed
 * - pauses while any video is playing
 * - she can switch it off with the little button (bottom-left)
 * - never intercepts taps; hidden for visitors who prefer reduced motion
 */
export default function NyscRain() {
  const { inView } = useSectionState("nysc");
  const [enabled, setEnabled] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const check = () =>
      setVideoPlaying(Array.from(document.querySelectorAll("video")).some((v) => !v.paused && !v.ended));
    const events = ["play", "pause", "ended"];
    events.forEach((e) => document.addEventListener(e, check, true)); // media events don't bubble
    return () => events.forEach((e) => document.removeEventListener(e, check, true));
  }, []);

  const pieces = useMemo(() => {
    const r = rng(2026);
    return Array.from({ length: 14 }, (_, i) => {
      const dur = 10 + r() * 9;
      return {
        id: i,
        style: {
          "--x": `${r() * 100}%`,
          "--sway": `${(r() < 0.5 ? -1 : 1) * (14 + r() * 40)}px`,
          "--rot": `${360 + r() * 540}deg`,
          "--dur": `${dur}s`,
          "--delay": `-${r() * dur}s`,
          "--w": `${5 + r() * 4}px`,
          "--h": `${7 + r() * 6}px`,
          "--c": COLORS[i % COLORS.length],
          "--r": r() < 0.3 ? "50%" : "2px",
        },
      };
    });
  }, []);

  const active = inView && enabled && !videoPlaying;

  return (
    <>
      <div className={`nysc-rain ${active ? "is-on" : ""}`} aria-hidden="true">
        {pieces.map((p) => (
          <i key={p.id} style={p.style} />
        ))}
      </div>

      <button
        type="button"
        className={`rain-toggle ${inView ? "is-visible" : ""}`}
        aria-pressed={enabled}
        aria-label={enabled ? "Turn confetti off" : "Turn confetti on"}
        onClick={() => setEnabled((e) => !e)}
      >
        <PartyPopper size={18} aria-hidden="true" />
        <span>{enabled ? "Confetti on" : "Confetti off"}</span>
      </button>
    </>
  );
}