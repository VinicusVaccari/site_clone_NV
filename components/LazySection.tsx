"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Reserved height shown before mount, to prevent scroll jump. */
  minHeight?: number | string;
  /** Pre-mount buffer. Default "400px" — starts loading before entering view. */
  rootMargin?: string;
  className?: string;
};

export default function LazySection({
  children,
  minHeight = 600,
  rootMargin = "400px",
  className,
}: Props) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, rootMargin]);

  return (
    <div
      ref={ref}
      className={className}
      style={!shown ? { minHeight } : undefined}
      aria-busy={!shown || undefined}
    >
      {shown ? children : null}
    </div>
  );
}
