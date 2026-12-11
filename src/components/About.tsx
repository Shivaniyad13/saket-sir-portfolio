import { profile } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              id="about-title"
              eyebrow="About"
              title="Research discipline, applied to public good."
            />
          </Reveal>

          <div>
            <Reveal delay={80}>
              <div className="space-y-5 text-[15.5px] leading-[1.75] text-slate-300">
                {profile.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <blockquote className="mt-9 border-l-2 border-amber-400/60 pl-5">
                <p className="font-display text-lg leading-snug text-slate-200 sm:text-xl">
                  “{profile.pullQuote}”
                </p>
                <footer className="mt-3 text-[12px] uppercase tracking-[0.16em] text-slate-500">
                  Role mandate — President, KCRR
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M12 21s-7-4.35-7-10a7 7 0 1 1 14 0c0 5.65-7 10-7 10Z" />
                    <circle cx="12" cy="11" r="2.5" />
                  </svg>
                  New Delhi, India
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
                  </svg>
                  {profile.languages.join(" · ")}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
