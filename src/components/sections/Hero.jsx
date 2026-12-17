import { motion } from "framer-motion";
import { ChevronDown, PartyPopper } from "lucide-react";
import SmartImage from "../common/SmartImage";
import FlowerCorner from "../decor/FlowerCorner";
import HeroBubbles from "../decor/HeroBubbles";
import { imageUrl } from "../../utils/assets";
import { site } from "../../data/site";

export default function Hero() {
    const { eyebrow, title, titleEmphasis, intro, image, imageAlt, background } = site.hero;
    const bg = imageUrl(background); // null if the file isn't there yet -> gradient fallback

    return (
        <section id="hero" className="hero-stage">
            {/* Layers, back to front: photo -> see-through colour wash -> bubbles -> flowers -> content */}
            <div
                className="hero-bg"
                style={bg ? { backgroundImage: `url("${bg}")` } : undefined}
                aria-hidden="true"
            />
            <div className="hero-wash" aria-hidden="true" />
            <HeroBubbles />
            <FlowerCorner position="tr" />
            <FlowerCorner position="bl" />

            <div className="wrap hero-layout">
                {/* Portrait on the LEFT, so the background photo stays visible on the right */}
                <motion.div
                    className="hero-portrait"
                    initial={{ opacity: 0, x: -40, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                    <SmartImage file={image} alt={imageAlt} ratio="4 / 5" priority className="arch" />
                    <span className="hero-tag">{site.petName}</span>
                </motion.div>

                <motion.div
                    className="hero-card"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                    <a href="#nysc" className="hero-chip">
  <PartyPopper size={16} aria-hidden="true" /> Congratulations on your Passing Out
</a>
                    <p className="eyebrow">{eyebrow}</p>
                    <h1>
                        {title} <em>{titleEmphasis}</em>
                    </h1>
                    <p className="lead">{intro}</p>

                    <div className="hero-actions"> 
                        {/* <a href="#letters" className="btn btn-primary">
                            Read My Letter
                        </a> */}
                     <a href="#nysc" className="scroll-cue">
                            Scroll gently <ChevronDown size={18} />
                     </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}