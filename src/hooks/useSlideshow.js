import { useEffect, useState } from "react";

export default function useSlideshow(length, delay = 4000) {
  const [index, setIndex] = useState(0);

  // Depending on `index` restarts the timer after a manual change.
  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (reduceMotion) return undefined;
    const timer = setTimeout(() => setIndex((index + 1) % length), delay);
    return () => clearTimeout(timer);
  }, [index, length, delay]);

  return {
    index,
    next: () => setIndex((index + 1) % length),
    previous: () => setIndex((index - 1 + length) % length),
  };
}
