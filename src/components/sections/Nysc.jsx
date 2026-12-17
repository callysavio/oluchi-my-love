import NyscRibbon from "../nysc/NyscRibbon";
import NyscBanner from "../nysc/NyscBanner";
import NyscMessage from "../nysc/NyscMessage";
import NyscPhotos from "../nysc/NyscPhotos";
import NyscReels from "../nysc/NyscReels";
import NyscNext from "../nysc/NyscNext";
import NyscGratitude from "../nysc/NyscGratitude";
import NyscFinale from "../nysc/NyscFinale";
import NyscRain from "../nysc/NyscRain";

export default function Nysc() {
  return (
    <section id="nysc" className="nysc" aria-labelledby="nysc-title">
      <NyscRain />
      <NyscRibbon />
      <NyscBanner />
      <NyscMessage />
      <NyscPhotos />
      <NyscReels />
      <NyscNext />
      <NyscGratitude />
      <NyscFinale />
    </section>
  );
}