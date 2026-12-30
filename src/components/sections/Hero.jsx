import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import RevealText from "../ui/RevealText";
import Button from "../ui/Button";

export default function Hero({ play }) {
  const root = useRef(null);
  const shapes = useRef(null);
  const reduced = useReducedMotion();

  // Entrance for everything except the heading (RevealText handles that)
  useLayoutEffect(() => {
    const items = gsap.utils.toArray("[data-fade]", root.current);

    if (reduced) {
      gsap.set(items, { autoAlpha: 1, y: 0 });
      return;
    }
    if (!play) {
      gsap.set(items, { autoAlpha: 0, y: 30 });
      return;
    }
    const tween = gsap.fromTo(
      items,
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.12, delay: 0.6 }
    );
    return () => tween.kill();
  }, [play, reduced]);

  // Floating shapes and scroll parallax
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-float]", root.current).forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? -28 : 28,
          x: i % 2 ? 14 : -14,
          rotation: `+=${i % 2 ? 25 : -25}`,
          duration: 5 + i,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
      gsap.to(shapes.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pb-28 pt-32 md:px-10"
    >
      {/* Background */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[36rem] -translate-x-1/2 rounded-full bg-lime/10 blur-[150px]"
      />

      {/* Floating geometry */}
      <div ref={shapes} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          data-float
          className="absolute right-[7%] top-[20%] size-36 rounded-full border border-lime/40 md:size-72"
        />
        <div
          data-float
          className="absolute right-[24%] top-[58%] size-16 rotate-12 border border-white/20 md:size-24"
        />
        <div data-float className="absolute left-[12%] top-[22%] size-3 bg-lime md:size-4" />
        <svg
          data-float
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="absolute bottom-[24%] left-[5%] hidden w-16 text-white/30 md:block"
        >
          <path d="M50 8 L94 88 H6 Z" />
        </svg>
        <svg
          data-float
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="absolute right-[38%] top-[14%] hidden w-8 text-lime md:block"
        >
          <path d="M50 10V90M10 50H90" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-[1600px]">
        <p
          data-fade
          className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mute"
        >
          <span className="size-2 bg-lime" />
          Novex Digital — Software Studio
        </p>

        <RevealText
          as="h1"
          text="WE BUILD *DIGITAL EXPERIENCES* THAT MATTER."
          className="font-display text-hero font-bold uppercase"
          play={play}
          delay={0.15}
        />

        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p data-fade className="max-w-md text-base leading-relaxed text-mute md:text-lg">
            Novex Digital is a software studio crafting fast, scalable websites,
            applications and AI-powered products for growing businesses.
          </p>

          <div data-fade className="flex flex-wrap gap-4">
            <Button href="#work">Explore Our Work</Button>
            <Button href="#contact" variant="ghost">
              Let&apos;s Talk
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        data-fade
        className="absolute inset-x-6 bottom-8 flex items-end justify-between text-xs uppercase tracking-widest text-mute md:inset-x-10"
      >
        <span className="hidden md:block">Java · Spring Boot · React · AI</span>
        <a
          href="#about"
          className="flex items-center gap-3"
          aria-label="Scroll to the next section"
        >
          Scroll
          <span className="relative block h-14 w-px overflow-hidden bg-white/20">
            <span className="scroll-cue absolute inset-0 block bg-lime" />
          </span>
        </a>
      </div>
    </section>
  );
}