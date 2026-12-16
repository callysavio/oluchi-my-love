// Soft, translucent bubbles that drift slowly behind the hero content.
// `c` is an "R G B" colour; `extra: true` hides a bubble on small phones to keep it calm.
const BUBBLES = [
    { x: "4%", y: "12%", s: 96, c: "244 182 194", dx: "18px", dy: "-28px", dur: "12s", delay: "-3s" },
    { x: "14%", y: "62%", s: 54, c: "185 163 227", dx: "-14px", dy: "-22px", dur: "10s", delay: "-6s" },
    { x: "22%", y: "8%", s: 34, c: "255 255 255", dx: "10px", dy: "20px", dur: "9s", delay: "-1s" },
    { x: "30%", y: "80%", s: 120, c: "232 176 74", dx: "22px", dy: "-18px", dur: "14s", delay: "-8s" },
    { x: "41%", y: "30%", s: 26, c: "143 208 218", dx: "-8px", dy: "16px", dur: "8s", delay: "-4s", extra: true },
    { x: "48%", y: "88%", s: 64, c: "244 182 194", dx: "16px", dy: "-24px", dur: "11s", delay: "-2s", extra: true },
    { x: "56%", y: "6%", s: 78, c: "185 163 227", dx: "-20px", dy: "22px", dur: "13s", delay: "-9s" },
    { x: "64%", y: "70%", s: 38, c: "255 255 255", dx: "12px", dy: "-16px", dur: "9s", delay: "-5s", extra: true },
    { x: "72%", y: "18%", s: 110, c: "238 127 114", dx: "-18px", dy: "-20px", dur: "15s", delay: "-7s" },
    { x: "80%", y: "52%", s: 46, c: "143 208 218", dx: "14px", dy: "22px", dur: "10s", delay: "-3s" },
    { x: "88%", y: "82%", s: 92, c: "244 182 194", dx: "-16px", dy: "-26px", dur: "12s", delay: "-10s" },
    { x: "92%", y: "10%", s: 40, c: "232 176 74", dx: "-10px", dy: "18px", dur: "9s", delay: "-2s", extra: true },
    { x: "8%", y: "38%", s: 22, c: "238 127 114", dx: "12px", dy: "-14px", dur: "8s", delay: "-6s", extra: true },
    { x: "36%", y: "50%", s: 18, c: "255 255 255", dx: "-6px", dy: "12px", dur: "7s", delay: "-1s", extra: true },
    { x: "60%", y: "40%", s: 30, c: "185 163 227", dx: "8px", dy: "-18px", dur: "10s", delay: "-8s", extra: true },
    { x: "96%", y: "36%", s: 58, c: "185 163 227", dx: "-12px", dy: "20px", dur: "13s", delay: "-4s" },
];

export default function HeroBubbles() {
    return (
        <div className="hero-bubbles" aria-hidden="true">
            {BUBBLES.map((b, i) => (
                <span
                    key={i}
                    className={`bubble ${b.extra ? "bubble-extra" : ""}`}
                    style={{
                        "--x": b.x,
                        "--y": b.y,
                        "--s": `${b.s}px`,
                        "--c": b.c,
                        "--dx": b.dx,
                        "--dy": b.dy,
                        "--dur": b.dur,
                        "--delay": b.delay,
                    }}
                />
            ))}
        </div>
    );
}