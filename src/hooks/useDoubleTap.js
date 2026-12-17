import { useCallback, useRef } from "react";

// Works for a double-tap on a phone and a double-click on desktop. Use it as an onClick handler.
export default function useDoubleTap(callback, delay = 300) {
  const last = useRef(0);
  return useCallback(
    (event) => {
      const now = Date.now();
      if (now - last.current < delay) {
        last.current = 0;
        callback(event);
      } else {
        last.current = now;
      }
    },
    [callback, delay]
  );
}