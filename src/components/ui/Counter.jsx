import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

export default function Counter({ to, suffix = "", duration = 2 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      el.textContent = `${to}${suffix}`;
      return;
    }

    el.textContent = `0${suffix}`;
    const state = { v: 0 };
    const tween = gsap.to(state, {
      v: to,
      duration,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(state.v)}${suffix}`;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [to, suffix, duration]);

  return <span ref={ref} />;
}