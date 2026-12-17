import { useState } from "react";
import { Check } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import Confetti from "../decor/Confetti";
import { nysc } from "../../data/nysc";
import { haptic } from "../../utils/haptic";

export default function NyscGratitude() {
  const { gratitude } = nysc;
  const total = gratitude.items.length;
  const [checked, setChecked] = useState(() => new Set());
  const [fire, setFire] = useState(0);
  const done = checked.size === total;

   const toggle = (i) => {
    const next = new Set(checked);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setChecked(next);
    haptic(12);
    if (next.size === total) {
      setFire((f) => f + 1); // everything ticked: celebrate
      haptic([20, 40, 20, 40, 80]);
    }
  };

  return (
    <div className="nysc-block">
      <div className="wrap">
        <SectionHeading eyebrow={gratitude.eyebrow} title={gratitude.title} subtitle={gratitude.text} />

        <Reveal className="thanks-card">
          <Confetti fire={fire} count={50} />

          <div
            className="thanks-bar"
            role="progressbar"
            aria-label="Things thanked for"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={checked.size}
          >
            <i style={{ "--p": checked.size / total }} />
          </div>

          <ul className="thanks-list">
            {gratitude.items.map((item, i) => {
              const on = checked.has(i);
              return (
                <li key={item}>
                  <button type="button" className="thanks-item" aria-pressed={on} onClick={() => toggle(i)}>
                    <span className="thanks-tick" aria-hidden="true">
                      <Check size={18} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="thanks-count" aria-live="polite">
            {done ? gratitude.done : `${checked.size} of ${total} thanked`}
          </p>
        </Reveal>
      </div>
    </div>
  );
}