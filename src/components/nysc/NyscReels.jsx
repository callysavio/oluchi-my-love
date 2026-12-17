import { useEffect, useRef, useState } from "react";
import { Video } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import VideoCard from "../gallery/VideoCard";
import { nysc } from "../../data/nysc";

export default function NyscReels() {
  const { reelsIntro, videos } = nysc;
  const listRef = useRef(null);
  const [active, setActive] = useState(0);

  // Keep the dots in step with her swipes.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const items = Array.from(list.children);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(items.indexOf(e.target));
        }),
      { root: list, threshold: 0.6 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i) => {
    const list = listRef.current;
    const el = list?.children[i];
    if (!list || !el) return;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="nysc-block nysc-reels-band">
      <div className="wrap">
        <SectionHeading eyebrow={reelsIntro.eyebrow} title={reelsIntro.title} subtitle={reelsIntro.text} />

        <ul ref={listRef} className="reels">
          {videos.map((v, i) => (
            <Reveal as="li" key={v.id} delay={i * 0.08} className="reel">
              <div className="reel-frame">
                <VideoCard video={v.video} poster={v.poster} title={v.title} ratio={v.ratio} />
                <span className="reel-badge">
                  <Video size={13} aria-hidden="true" /> Video
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="reel-dots">
          {videos.map((v, i) => (
            <button
              key={v.id}
              type="button"
              className="reel-dot"
              aria-label={`Show video ${i + 1} of ${videos.length}`}
              aria-current={active === i ? "true" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <p className="reels-hint" aria-hidden="true">
          Swipe to see more →
        </p>
      </div>
    </div>
  );
}