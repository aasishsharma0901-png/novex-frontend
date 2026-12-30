import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";

function parse(text) {
  return text.split("*").flatMap((chunk, i) =>
    chunk
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: i % 2 === 1 }))
  );
}

export default function RevealText({
  text,
  as: Tag = "h2",
  className = "",
  scroll = false,
  play = true,
  delay = 0,
  stagger = 0.07,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const words = parse(text);
  const plain = text.replace(/\*/g, "");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray("[data-word]", ref.current);

      if (reduced) {
        gsap.set(targets, { yPercent: 0 });
        return;
      }
      if (!scroll && !play) {
        gsap.set(targets, { yPercent: 110 });
        return;
      }
      gsap.fromTo(
        targets,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger,
          delay,
          scrollTrigger: scroll
            ? { trigger: ref.current, start: "top 85%", once: true }
            : undefined,
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [play, reduced, scroll, delay, stagger, text]);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map(({ word, accent }, i) => (
          <span
            key={i}
            className="mr-[0.22em] inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]"
          >
            <span data-word className={`inline-block ${accent ? "text-lime" : ""}`}>
              {word}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}