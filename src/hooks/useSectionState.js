import { useEffect, useState } from "react";

/**
 * Watches the section with this id.
 *   inView  -> any part of it is on screen
 *   passed  -> it is entirely above the screen (she has scrolled past it)
 */
export default function useSectionState(id) {
  const [state, setState] = useState({ inView: false, passed: false });

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) =>
        setState({
          inView: entry.isIntersecting,
          passed: !entry.isIntersecting && entry.boundingClientRect.top < 0,
        }),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  return state;
}