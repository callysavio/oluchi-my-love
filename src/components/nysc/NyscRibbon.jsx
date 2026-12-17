import { nysc } from "../../data/nysc";

// A slow-moving gold ribbon. The text is repeated twice so the loop is seamless;
// the second copy is hidden from screen readers.
export default function NyscRibbon() {
  return (
    <div className="nysc-ribbon">
      <div className="ribbon-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="ribbon-row" aria-hidden={copy === 1 ? "true" : undefined}>
            {nysc.ribbon.map((text) => (
              <li key={`${copy}-${text}`}>{text}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}