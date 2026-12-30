import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import ImageReveal from "../ui/ImageReveal";
import SectionLabel from "../ui/SectionLabel";
import Counter from "../ui/Counter";
import { stats } from "../../data/stats";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="01">About</SectionLabel>

        <div className="grid gap-16 md:grid-cols-12 md:gap-x-10">
          <RevealText
            text="WE TURN *COMPLEX IDEAS* INTO FAST, RELIABLE SOFTWARE."
            className="font-display text-h2 font-bold uppercase md:col-span-8 md:row-start-1"
            scroll
          />

          <div className="space-y-6 text-base leading-relaxed text-mute md:col-span-6 md:col-start-2 md:row-start-2 md:text-lg">
            <FadeUp as="p">
              Novex Digital is a software development studio. We design and build websites,
              web applications, mobile apps and AI-powered products for businesses that want
              technology to work as hard as they do.
            </FadeUp>
            <FadeUp as="p" delay={0.1}>
              Our team pairs sharp design with solid engineering: Java and Spring Boot on the
              back end, React on the front end, and a focus on performance, security and
              maintainability from the first commit.
            </FadeUp>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:mt-32">
            <ImageReveal className="aspect-[3/4] w-full bg-surface">
              {/* To use a photo instead: <img src={yourImage} alt="..." loading="lazy" className="h-full w-full object-cover" /> */}
              <div className="relative h-full w-full">
                <div aria-hidden="true" className="hero-grid absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 size-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/40"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
                />
                <div aria-hidden="true" className="absolute bottom-[16%] left-[16%] size-14 bg-lime" />
                <span className="absolute left-6 top-6 text-xs uppercase tracking-widest text-mute">
                  Novex / Studio
                </span>
              </div>
            </ImageReveal>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-y-12 border-t border-line pt-12 md:mt-32 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="order-2 mt-3 text-xs uppercase tracking-widest text-mute">{s.label}</dt>
              <dd className="font-display text-6xl font-bold text-lime md:text-8xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}