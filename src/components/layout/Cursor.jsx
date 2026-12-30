import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const INTERACTIVE = "a, button, summary, label, [role='button']";
const FIELD = "input, textarea, select";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    const both = [dot.current, ring.current];
    gsap.set(both, { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3.out" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3.out" });

    let inside = false;
    let overField = false;

    const sync = () =>
      gsap.to(both, { opacity: inside && !overField ? 1 : 0, duration: 0.2, overwrite: "auto" });

    const onMove = (e) => {
      if (!inside) {
        inside = true;
        gsap.set(both, { x: e.clientX, y: e.clientY });
        sync();
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      const field = Boolean(el.closest(FIELD));
      const hot = !field && Boolean(el.closest(INTERACTIVE));
      if (field !== overField) {
        overField = field;
        sync();
      }
      gsap.to(ring.current, { scale: hot ? 1.9 : 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    };

    const onLeave = () => {
      inside = false;
      sync();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-cursor");
      gsap.killTweensOf(both);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] size-10 rounded-full border border-white opacity-0 mix-blend-difference"
      />
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] size-2 rounded-full bg-white opacity-0 mix-blend-difference"
      />
    </>
  );
}