import { Fragment } from "react";
import { Heart } from "lucide-react";
import Reveal from "../common/Reveal";
import { nysc } from "../../data/nysc";
import { site } from "../../data/site";

export default function NyscMessage() {
  const { message } = nysc;

  return (
    <div className="nysc-message">
      <div className="wrap">
        <Reveal as="article" className="paper nysc-letter">
          <div className="paper-inner">
            <p className="nysc-letter-label">
              <Heart size={16} aria-hidden="true" /> {message.label}
            </p>
            <p className="greeting">{message.greeting}</p>

            {message.paragraphs.map((p, i) => (
              <Fragment key={i}>
                <Reveal as="p" delay={0.04}>
                  {p}
                </Reveal>
                {i === message.pullAfter && (
                  <Reveal as="blockquote" className="nysc-pull">
                    {message.pull}
                  </Reveal>
                )}
              </Fragment>
            ))}

            <div className="signoff">
              <p>{message.closing}</p>
              <span className="signature">{site.yourName}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}