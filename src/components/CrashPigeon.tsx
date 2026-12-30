"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Decorative pigeon that flies into the "Partner with us" headline.
 * Mounted only once the section is on screen, so visitors see the animation
 * from its first frame and nobody downloads it before reaching it.
 */
export default function CrashPigeon() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="cta-pigeon" aria-hidden="true">
      {visible && (
        <picture>
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet="/pigeon-still.webp"
          />
          <source media="(max-width: 1100px)" srcSet="/pigeon-walk.webp" />
          {/* next/image can't art-direct between animated sources */}
          <img src="/pigeon-crash.webp" alt="" />
        </picture>
      )}
    </div>
  );
}
