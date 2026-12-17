// A short vibration on phones that support it (Android). Silently does nothing elsewhere.
export const haptic = (pattern = 12) => {
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(pattern);
  } catch {
    /* ignore */
  }
};