import { ArrowDown } from "lucide-react";
import Reveal from "../common/Reveal";
import { requestLoveSong } from "../../utils/musicBus";
import { nysc } from "../../data/nysc";
import { site } from "../../data/site";

export default function NyscFinale() {
  const { finale } = nysc;

  return (
    <div className="nysc-dark nysc-finale">
      <div className="wrap">
        <Reveal className="finale-inner">
          <p className="eyebrow">{finale.eyebrow}</p>
          <p className="finale-line">{finale.line1}</p>
          <p className="finale-line finale-line-gold">{finale.line2}</p>
          <p className="finale-text">{finale.text}</p>
          <span className="signature">{site.yourName}</span>
          <a href="#about" className="btn nysc-btn" onClick={requestLoveSong}>
            {finale.button} <ArrowDown size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </div>
  );
}