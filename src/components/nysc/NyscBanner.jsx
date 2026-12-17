import { useState } from "react";
import { Award, PartyPopper } from "lucide-react";
import Reveal from "../common/Reveal";
import SmartImage from "../common/SmartImage";
import Confetti from "../decor/Confetti";
import useDoubleTap from "../../hooks/useDoubleTap";
import { haptic } from "../../utils/haptic";
import { nysc } from "../../data/nysc";

export default function NyscBanner() {
  const { banner, featured } = nysc;
  const [burst, setBurst] = useState(0);

  const celebrate = () => {
    setBurst((b) => b + 1);
    haptic([30, 40, 30]);
  };
  const onPortraitTap = useDoubleTap(celebrate);

  return (
    <div className="nysc-dark nysc-banner">
      <Confetti fire={burst} count={70} />

      <div className="wrap">
        <div className="nysc-banner-grid">
          <Reveal className="nysc-copy">
            <span className="nysc-seal" aria-hidden="true">
              <Award size={30} strokeWidth={1.6} />
            </span>
            <p className="eyebrow">{banner.eyebrow}</p>
            <p className="nysc-script">{banner.script}</p>
            <h2 id="nysc-title">
              {banner.title} <em>{banner.titleEm}</em>
            </h2>
            <p className="nysc-sub">{banner.sub}</p>

            <button type="button" className="btn nysc-btn" onClick={celebrate}>
              {banner.button} <PartyPopper size={20} aria-hidden="true" />
            </button>
          </Reveal>

          <Reveal className="nysc-portrait" delay={0.12}>
            <button
              type="button"
              className="portrait-btn"
              onClick={onPortraitTap}
              aria-label="Rita's portrait. Double-tap for a confetti surprise."
            >
              <SmartImage file={featured.file} alt={featured.alt} ratio="4 / 5" priority className="arch" />
            </button>
            <span className="nysc-portrait-tag">{featured.tag}</span>
            <p className="nysc-hint" aria-hidden="true">
              Double-tap Rita for a surprise
            </p>
          </Reveal>
        </div>

        <ul className="nysc-stats">
          {banner.stats.map((s) => (
            <Reveal as="li" key={s.value} className="nysc-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}