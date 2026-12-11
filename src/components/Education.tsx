import { education } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              id="education-title"
              eyebrow="Education"
              title="From neuroscience labs to public systems."
            />
          </Reveal>

          <ol className="space-y-3">
            {education.map((item, index) => (
              <Reveal as="li" key={item.school} delay={index * 60}>
                <div className="card card-hover flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-5">
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-semibold text-white">{item.school}</h3>
                    <p className="mt-1 text-[13px] text-slate-400">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-[11.5px] uppercase tracking-[0.12em] text-slate-500">
                    {item.years}
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
