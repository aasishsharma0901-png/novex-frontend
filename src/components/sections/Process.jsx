import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import useMediaQuery from "../../hooks/useMediaQuery";
import { steps } from "../../data/process";
import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";

function Tags({ tags }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wider text-mute"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProcessPinned() {
  const root = useRef(null);
  const bar = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    let last = 0;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: `+=${steps.length * 80}%`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          gsap.set(bar.current, { scaleY: self.progress });
          const idx = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          if (idx !== last) {
            last = idx;
            setActive(idx);
          }
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const step = steps[active];

  return (
    <div ref={root} className="relative flex h-svh items-center overflow-hidden px-10">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-12 gap-x-10 pt-16">
        <div className="col-span-5">
          <SectionLabel index="05">Process</SectionLabel>
          <RevealText
            text="HOW WE *WORK*"
            className="font-display font-bold uppercase [font-size:clamp(2.25rem,4.2vw,4.5rem)]"
            scroll
          />

          <div className="relative mt-10 pl-6">
            <div className="absolute inset-y-0 left-0 w-px bg-line">
              <div ref={bar} className="h-full origin-top scale-y-0 bg-lime" />
            </div>
            <ol aria-hidden="true" className="space-y-3">
              {steps.map((s, i) => (
                <li
                  key={s.id}
                  className={`flex items-baseline gap-4 font-display text-xl uppercase transition-colors duration-300 ${
                    i === active ? "text-lime" : i < active ? "text-paper" : "text-mute/50"
                  }`}
                >
                  <span className="text-xs">{s.number}</span>
                  {s.title}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="col-span-7 flex min-h-[22rem] items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="w-full"
            >
              <span className="text-outline block font-display font-bold leading-none [font-size:clamp(6rem,14vw,14rem)]">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-h3 font-bold uppercase">{step.title}</h3>
              <p className="mt-4 max-w-lg text-mute md:text-lg">{step.description}</p>
              <Tags tags={step.tags} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute bottom-8 right-10 font-display text-sm tracking-widest text-mute"
      >
        <span className="text-lime">{String(active + 1).padStart(2, "0")}</span> /{" "}
        {String(steps.length).padStart(2, "0")}
      </p>

      {/* Screen readers get all six steps at once */}
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.id}>
            {s.title}: {s.description}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProcessStatic() {
  return (
    <div className="px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="05">Process</SectionLabel>
        <RevealText
          text="HOW WE *WORK*"
          className="mb-16 font-display text-h2 font-bold uppercase"
          scroll
        />
        <ol className="border-t border-line">
          {steps.map((s) => (
            <li key={s.id}>
              <FadeUp className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10">
                <span className="font-display text-5xl font-bold text-lime md:col-span-2 md:text-7xl">
                  {s.number}
                </span>
                <div className="md:col-span-6 md:col-start-5">
                  <h3 className="font-display text-h3 font-bold uppercase">{s.title}</h3>
                  <p className="mt-3 text-mute md:text-lg">{s.description}</p>
                  <Tags tags={s.tags} />
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Process() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");

  return (
    <section id="process" className="relative border-t border-line">
      {desktop && !reduced ? <ProcessPinned /> : <ProcessStatic />}
    </section>
  );
}