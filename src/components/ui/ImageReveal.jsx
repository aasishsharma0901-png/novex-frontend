import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";

// Wrap an <img> or any visual. The inner layer is taller than the frame so the parallax never shows an edge.
export default function ImageReveal({ className = "", children }) {
  const root = useRef(null);
  const inner = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const trigger = { trigger: root.current, start: "top 85%", once: true };

      gsap.fromTo(
        root.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: trigger }
      );
      gsap.fromTo(
        inner.current,
        { scale: 1.3 },
        { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: trigger }
      );
      gsap.fromTo(
        inner.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={root} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 -top-[7.5%] h-[115%]">
        {children}
      </div>
    </div>
  );
}