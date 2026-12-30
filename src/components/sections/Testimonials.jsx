import { useState,useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useReducedMotion from "../../hooks/useReducedMotion";
import { testimonials } from "../../data/testimonials";
import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";

const total = testimonials.length;

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function Testimonials() {
  const [[index, dir], setPage] = useState([0, 1]);
  const reduced = useReducedMotion();
  useEffect(() => {
  if (reduced || total <= 1) return;

  const interval = setInterval(() => {
    setPage(([i]) => [(i + 1) % total, 1]);
  }, 3000);

  return () => clearInterval(interval);
}, [reduced]);
  const shift = reduced ? 0 : 60;

  const go = (step) => setPage(([i]) => [(i + step + total) % total, step]);
  const jump = (n) => setPage(([i]) => [n, n > i ? 1 : -1]);

  const variants = {
    enter: (d) => ({ opacity: 0, x: d * shift }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d * -shift }),
  };

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label="Client testimonials (sample content)"
      className="relative border-t border-line px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-4">
          <SectionLabel index="07">Testimonials</SectionLabel>
          <RevealText
            text="WHAT CLIENTS *SAY*"
            className="font-display text-h2 font-bold uppercase"
            scroll
          />
          <FadeUp className="mt-8">
            <span className="inline-block border border-lime/50 px-3 py-1 text-xs uppercase tracking-widest text-lime">
              Sample content
            </span>
            <p className="mt-4 max-w-xs text-sm text-mute">
              These are fictional examples that show the layout. Real, approved client feedback
              replaces them before launch.
            </p>
          </FadeUp>
        </div>

        <FadeUp className="md:col-span-8">
          <div aria-live="polite" className="min-h-[24rem] md:min-h-[22rem]">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={t.id}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduced ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
              >
                <span
                  aria-hidden="true"
                  className="text-outline block font-display font-bold leading-none [font-size:clamp(5rem,10vw,9rem)]"
                >
                  “
                </span>

                <blockquote className="mt-2 font-display font-medium leading-snug [font-size:clamp(1.5rem,3vw,2.75rem)]">
                  {t.quote}
                </blockquote>

                <figcaption className="mt-10 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-14 shrink-0 place-items-center bg-lime font-display text-lg font-bold text-ink"
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-mute">
                      {t.role}, {t.company}
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-widest text-lime/80">
                      Sample testimonial, not a real client
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
            <p aria-hidden="true" className="font-display text-sm tracking-widest text-mute">
              <span className="text-lime">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(total).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-6">
              <div className="hidden gap-2 sm:flex">
                {testimonials.map((item, n) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jump(n)}
                    aria-label={`Show testimonial ${n + 1}`}
                    aria-current={n === index}
                    className="grid size-6 place-items-center"
                  >
                    <span
                      className={`block h-0.5 transition-all duration-500 ease-out-expo ${
                        n === index ? "w-8 bg-lime" : "w-4 bg-white/25 hover:bg-white/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="grid size-12 place-items-center rounded-full border border-white/25 transition-colors hover:border-lime hover:text-lime"
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="grid size-12 place-items-center rounded-full border border-white/25 transition-colors hover:border-lime hover:text-lime"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}