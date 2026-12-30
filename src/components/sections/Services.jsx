import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { handleAnchor } from "../../lib/scroll";
import { services } from "../../data/services";
import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";

export default function Services() {
  const list = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray("[data-row]");
      if (reduced) {
        gsap.set(rows, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 60 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: list.current, start: "top 80%", once: true },
        }
      );
    }, list);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="services" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="02">Services</SectionLabel>

        <div className="mb-20 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <RevealText
            text="WHAT WE *BUILD*"
            className="font-display text-h2 font-bold uppercase"
            scroll
          />
          <FadeUp as="p" className="max-w-sm text-mute md:text-lg">
            From first sketch to production release, we cover the full journey of a digital product.
          </FadeUp>
        </div>

        <ul ref={list} className="border-b border-line">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.id} data-row>
                <a
                  href="#contact"
                  onClick={(e) => handleAnchor(e, "#contact")}
                  className="group relative block overflow-hidden border-t border-line"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />

                  <div className="relative grid items-center gap-6 px-4 py-8 transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink md:grid-cols-12 md:px-6 md:py-12">
                    <span className="font-display text-sm text-mute transition-colors duration-500 group-hover:text-ink md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <h3 className="font-display text-h3 font-bold uppercase md:col-span-4">
                      {s.title}
                    </h3>

                    <div className="md:col-span-5">
                      <p className="text-mute transition-colors duration-500 group-hover:text-ink/75">
                        {s.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wider text-mute transition-colors duration-500 group-hover:border-ink/30 group-hover:text-ink"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-6">
                      <Icon
                        aria-hidden="true"
                        size={36}
                        strokeWidth={1.5}
                        className="text-lime transition-all duration-500 ease-out-expo group-hover:rotate-12 group-hover:scale-110 group-hover:text-ink"
                      />
                      <ArrowUpRight
                        aria-hidden="true"
                        size={28}
                        className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-45"
                      />
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}