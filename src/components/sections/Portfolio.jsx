import { useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { handleAnchor } from "../../lib/scroll";
import { projects } from "../../data/projects";
import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";
import Button from "../ui/Button";
import ProjectVisual from "../ui/ProjectVisual";

function ProjectCard({ project, index }) {
  const external = Boolean(project.href);
  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : { onClick: (e) => handleAnchor(e, "#contact") };

  return (
    <article className="md:w-[40vw] md:shrink-0">
      <a href={project.href ?? "#contact"} {...linkProps} className="group block">
        <div data-visual className="relative aspect-[16/10] overflow-hidden bg-surface">
          <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-105">
            <ProjectVisual variant={project.variant} />
          </div>
          <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-widest text-mute backdrop-blur">
            {project.status}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-lime text-xs font-semibold uppercase tracking-wider text-ink transition-transform duration-500 ease-out-expo group-hover:scale-100 group-focus-visible:scale-100"
          >
            {external ? "View" : "Discuss"}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-widest text-mute">
          <span className="text-lime">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>

        <h3 className="mt-3 font-display text-h3 font-bold uppercase transition-colors duration-300 group-hover:text-lime">
          {project.name}
        </h3>
        <p className="mt-3 max-w-md text-mute">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wider text-mute"
            >
              {t}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
          {project.cta}
          <ArrowUpRight
            aria-hidden="true"
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          {external && <span className="sr-only">(opens in a new tab)</span>}
        </span>
      </a>
    </article>
  );
}

export default function Portfolio() {
  const section = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Image reveal: every visual wipes up when the section comes into view
      gsap.fromTo(
        "[data-visual]",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "expo.inOut",
          stagger: 0.15,
          scrollTrigger: { trigger: section.current, start: "top 70%", once: true },
        }
      );
    }, section);

    // Pinned horizontal scroll, desktop only
    mm.add("(min-width: 768px)", () => {
      const distance = () => track.current.scrollWidth - window.innerWidth;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(track.current, { x: () => -distance() }, 0)
        .to(bar.current, { scaleX: 1 }, 0);
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={section}
      id="work"
      className={`relative border-t border-line ${
        reduced ? "overflow-x-auto md:py-24" : "md:flex md:h-svh md:items-center md:overflow-hidden"
      }`}
    >
      <div
        ref={track}
        className="flex flex-col gap-20 px-6 py-32 md:w-max md:shrink-0 md:flex-row md:items-center md:gap-[6vw] md:px-10 md:py-0"
      >
        <div className="md:w-[34vw] md:shrink-0">
          <SectionLabel index="04">Work</SectionLabel>
          <RevealText
            text="SELECTED *WORK*"
            className="font-display text-h2 font-bold uppercase"
            scroll
          />
          <FadeUp as="p" className="mt-8 max-w-sm text-mute md:text-lg">
            A mix of live products and concept builds that show how we approach design,
            architecture and performance.
          </FadeUp>
          <p
            aria-hidden="true"
            className="mt-10 hidden items-center gap-3 text-xs uppercase tracking-widest text-mute md:flex"
          >
            Keep scrolling <ArrowRight size={16} className="text-lime" />
          </p>
        </div>

        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}

        <div className="md:w-[34vw] md:shrink-0">
          <h3 className="font-display text-h3 font-bold uppercase">
            Have a project <span className="text-lime">in mind?</span>
          </h3>
          <p className="mb-8 mt-4 max-w-sm text-mute">
            Tell us what you want to build and we will come back with a clear plan.
          </p>
          <Button href="#contact">Start a project</Button>
        </div>
      </div>

      {!reduced && (
        <div
          aria-hidden="true"
          className="absolute inset-x-10 bottom-8 hidden h-px bg-line md:block"
        >
          <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
        </div>
      )}
    </section>
  );
}