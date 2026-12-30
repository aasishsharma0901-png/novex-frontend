import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";

export default function FadeUp({ as: Tag = "div", delay = 0, y = 40, className = "", children }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          delay,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced, delay, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}