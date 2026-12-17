import { useState } from "react";
import { Camera } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import SmartImage from "../common/SmartImage";
import Lightbox from "../gallery/Lightbox";
import { nysc } from "../../data/nysc";

export default function NyscPhotos() {
  const [index, setIndex] = useState(null);
  const { photosIntro, photos } = nysc;

  return (
    <div className="nysc-block">
      <div className="wrap">
        <SectionHeading eyebrow={photosIntro.eyebrow} title={photosIntro.title} subtitle={photosIntro.text} />

        <ul className="nysc-masonry">
          {photos.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.08} className="nysc-shot">
              <button
                type="button"
                className="nysc-shot-btn"
                onClick={() => setIndex(i)}
                aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
              >
                <SmartImage file={p.file} alt={p.alt} ratio={p.ratio} natural />
                <span className="nysc-shot-icon" aria-hidden="true">
                  <Camera size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox items={photos} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </div>
  );
}