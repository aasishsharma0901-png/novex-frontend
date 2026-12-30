import RevealText from "../ui/RevealText";
import FadeUp from "../ui/FadeUp";
import SectionLabel from "../ui/SectionLabel";
import EnquiryForm from "./EnquiryForm";
import { company } from "../../data/company";

const label = "text-xs uppercase tracking-widest text-mute";
const link = "text-lg transition-colors hover:text-lime";

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-line px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="08">Contact</SectionLabel>

        <RevealText
          text="LET’S BUILD *SOMETHING EXTRAORDINARY.*"
          className="font-display font-bold uppercase [font-size:clamp(2rem,8.5vw,9rem)]"
          scroll
        />

        <div className="mt-20 grid gap-16 md:mt-32 md:grid-cols-12 md:gap-x-10">
          <FadeUp className="md:col-span-4">
            <p className="max-w-sm text-mute md:text-lg">
              Tell us about your project and we will get back to you with a clear next step.
            </p>

            <dl className="mt-12 space-y-8">
              <div>
                <dt className={label}>Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${company.email}`} className={link}>
                    {company.email}
                  </a>
                </dd>
              </div>

              {company.phone && (
                <div>
                  <dt className={label}>Phone</dt>
                  <dd className="mt-2">
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className={link}>
                      {company.phone}
                    </a>
                  </dd>
                </div>
              )}

              {company.location && (
                <div>
                  <dt className={label}>Location</dt>
                  <dd className="mt-2 text-lg">{company.location}</dd>
                </div>
              )}

              {company.socials.length > 0 && (
                <div>
                  <dt className={label}>Follow</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                      {company.socials.map((s) => (
                        <li key={s.label}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                            {s.label}
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          </FadeUp>

          <FadeUp delay={0.1} className="md:col-span-7 md:col-start-6">
            <EnquiryForm />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}