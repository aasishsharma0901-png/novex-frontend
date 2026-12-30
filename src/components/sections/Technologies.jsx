import Marquee from "../ui/Marquee";
import RevealText from "../ui/RevealText";
import SectionLabel from "../ui/SectionLabel";
import { tech } from "../../data/tech";

export default function Technologies() {
  const reversed = [...tech].reverse();

  return (
    <section id="technologies" className="relative overflow-hidden border-t border-line py-32 md:py-48">
      <div className="mx-auto mb-20 max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="03">Technologies</SectionLabel>
        <RevealText
          text="THE STACK BEHIND *EVERY BUILD*"
          className="max-w-4xl font-display text-h2 font-bold uppercase"
          scroll
        />
      </div>

      <div className="space-y-8 md:space-y-12">
        <Marquee items={tech} duration={40} />
        <Marquee items={reversed} reverse duration={46} />
      </div>
    </section>
  );
}