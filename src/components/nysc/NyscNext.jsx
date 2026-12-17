import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { nysc } from "../../data/nysc";

export default function NyscNext() {
  const { next } = nysc;

  return (
    <div className="nysc-block nysc-next">
      <div className="wrap">
        <SectionHeading eyebrow={next.eyebrow} title={next.title} />

        <Reveal className="nysc-assure">
          <p className="nysc-lead">{next.lead}</p>
          <p>{next.text}</p>
        </Reveal>

        <ul className="wishes">
          {next.wishes.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 0.1} className="wish">
              <span className="wish-icon">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="nysc-verse">
          <blockquote>{next.verse.text}</blockquote>
          <cite>{next.verse.cite}</cite>
        </Reveal>
      </div>
    </div>
  );
}