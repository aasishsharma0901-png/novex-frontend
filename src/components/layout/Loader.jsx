import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";

export default function Loader({ onReveal }) {
  const root = useRef(null);
  const count = useRef(null);
  const bar = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      onReveal();
      return;
    }

    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";

    const state = { v: 0 };
    const tl = gsap.timeline();
    tl.to(state, {
      v: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        count.current.textContent = String(Math.round(state.v)).padStart(3, "0");
      },
    })
      .to(bar.current, { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
      .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.1)
      .call(
        () => {
          document.documentElement.style.overflow = "";
          onReveal();
        },
        null,
        2.55
      )
      .set(root.current, { display: "none" });

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, [reduced, onReveal]);

  if (reduced) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading Novex Digital"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
    >
      <div className="flex justify-between font-display text-xs uppercase tracking-widest text-mute md:text-sm">
        <span>Novex Digital</span>
        <span>Software Studio</span>
      </div>

      <div>
        <p
          ref={count}
          className="font-display font-bold leading-none text-lime [font-size:clamp(6rem,24vw,22rem)]"
        >
          000
        </p>
        <div className="mt-6 h-px w-full bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
        </div>
      </div>
    </div>
  );
}