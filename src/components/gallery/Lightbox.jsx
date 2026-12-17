import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import SmartImage from "../common/SmartImage";
import useDoubleTap from "../../hooks/useDoubleTap";

/**
 * Full-screen photo viewer.
 * items: [{ file, alt, caption }]   index: number | null (null = closed)
 * Phone:   swipe left/right = browse, swipe down = close, double-tap = zoom, drag = pan when zoomed
 * Keyboard: Esc closes (or un-zooms), arrows navigate, Tab stays inside.
 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const item = index !== null ? items[index] : null;
  const open = Boolean(item);
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const touch = useRef(null);
  const [zoom, setZoom] = useState(false);
  const n = items.length;
  const go = (d) => onChange((index + d + n) % n);
  const toggleZoom = () => setZoom((z) => !z);
  const onImageTap = useDoubleTap(toggleZoom);

  // A new photo (or closing) always starts un-zoomed.
  useEffect(() => {
    setZoom(false);
  }, [index]);

  // When zooming in, start from the middle of the photo.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || !zoom) return;
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  }, [zoom]);

  // Lock page scroll, move focus in, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") (zoom ? setZoom(false) : onClose());
      else if (e.key === "ArrowRight" && n > 1 && !zoom) go(1);
      else if (e.key === "ArrowLeft" && n > 1 && !zoom) go(-1);
      else if (e.key === "Tab") {
        const f = dialogRef.current?.querySelectorAll("button");
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onTouchStart = (e) => {
    if (zoom || e.touches.length > 1) {
      touch.current = null; // zoomed = she is panning; two fingers = pinching
      return;
    }
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e) => {
    const start = touch.current;
    touch.current = null;
    if (!start || zoom) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dy) > 90 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      onClose(); // swipe down closes
    } else if (n > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close photo viewer">
            <X size={26} />
          </button>

          <button
            type="button"
            className="lb-btn lb-zoom"
            onClick={toggleZoom}
            aria-label={zoom ? "Zoom out" : "Zoom in"}
          >
            {zoom ? <ZoomOut size={24} /> : <ZoomIn size={24} />}
          </button>

          {n > 1 && (
            <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft size={30} />
            </button>
          )}

          <motion.figure
            key={index}
            className={`lb-figure ${zoom ? "is-zoomed" : ""}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
          >
            <div ref={stageRef} className="lb-stage">
              <SmartImage file={item.file} alt={item.alt} contain priority onClick={onImageTap} />
            </div>
            <figcaption>
              {item.caption && <span>{item.caption}</span>}
              <small>
                {index + 1} / {n}
              </small>
            </figcaption>
            <p className="lb-hint" aria-hidden="true">
              Swipe to browse · Double-tap to zoom · Swipe down to close
            </p>
          </motion.figure>

          {n > 1 && (
            <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight size={30} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}