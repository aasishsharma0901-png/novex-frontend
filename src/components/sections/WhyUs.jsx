import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { reasons } from "../../data/reasons";
import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";

export default function WhyUs() {
  const list = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-item]").forEach((item) => {
        const line = item.querySelector("[data-line]");
        const parts = item.querySelectorAll("[data-part]");

        gsap
          .timeline({
            scrollTrigger: { trigger: item, start: "top 82%", once: true },
          })
          .fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "expo.inOut" }
          )
          .fromTo(
            parts,
            { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1 },
            0.2
          );
      });
    }, list);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="why-us" className="relative border-t border-line px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12 md:gap-x-10">
        {/* Sticky intro */}
        <div className="md:col-span-4 md:self-start md:sticky md:top-32">
          <SectionLabel index="06">Why choose us</SectionLabel>
          <RevealText
            text="BUILT TO *LAST*, NOT JUST TO LAUNCH."
            className="font-display text-h2 font-bold uppercase"
            scroll
          />
          <FadeUp as="p" className="mt-8 max-w-sm text-mute md:text-lg">
            The things that matter once the project is live: speed, stability and a team that
            stays reachable.
          </FadeUp>
        </div>

        {/* Statements */}
        <ol ref={list} className="md:col-span-7 md:col-start-6">
          {reasons.map((r, i) => (
            <li key={r.id} data-item className="group">
              <div className="relative h-px bg-line">
                <div
                  data-line
                  className="absolute inset-0 origin-left bg-white/30 transition-colors duration-500 group-hover:bg-lime"
                />
              </div>

              <div className="flex gap-6 py-10 md:gap-10 md:py-14">
                <span
                  data-part
                  className="w-8 shrink-0 pt-2 font-display text-sm text-lime md:w-12"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    data-part
                    className="font-display font-bold uppercase leading-[1.02] tracking-tight transition-all duration-500 ease-out-expo [font-size:clamp(1.75rem,3.4vw,3.25rem)] group-hover:translate-x-3 group-hover:text-lime"
                  >
                    {r.title}
                  </h3>
                  <p data-part className="mt-5 max-w-lg text-mute md:text-lg">
                    {r.description}
                  </p>
                  <p
                    data-part
                    className="mt-5 text-xs uppercase tracking-[0.2em] text-white/50"
                  >
                    {r.keywords.join(" / ")}
                  </p>
                </div>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="h-px bg-line" />
        </ol>
      </div>
    </section>
  );
}