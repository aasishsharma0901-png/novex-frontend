import { ArrowUp } from "lucide-react";
import { handleAnchor } from "../../lib/scroll";
import { navLinks } from "../../data/nav";
import { services } from "../../data/services";
import { company } from "../../data/company";

const heading = "mb-6 text-xs uppercase tracking-[0.25em] text-mute";
const link = "transition-colors hover:text-lime";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line px-6 pb-8 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, "#home")}
              aria-label="Novex Digital, back to top"
              className="font-display text-2xl font-bold tracking-tight"
            >
              NOVEX<span className="text-lime">.</span>
            </a>
            <p className="mt-6 max-w-xs text-mute">
              A software studio building websites, applications and AI-powered products.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <h2 className={heading}>Navigate</h2>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => handleAnchor(e, l.href)} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className={heading}>Services</h2>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" onClick={(e) => handleAnchor(e, "#services")} className={link}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className={heading}>Connect</h2>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${company.email}`} className={`${link} break-all`}>
                  {company.email}
                </a>
              </li>
              {company.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative wordmark */}
        <p
          aria-hidden="true"
          className="text-outline mt-20 select-none whitespace-nowrap font-display font-bold leading-[0.85] tracking-tight [font-size:clamp(5rem,24vw,26rem)]"
        >
          NOVEX
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs uppercase tracking-widest text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <a
            href="#home"
            onClick={(e) => handleAnchor(e, "#home")}
            className="inline-flex items-center gap-2 transition-colors hover:text-lime"
          >
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}