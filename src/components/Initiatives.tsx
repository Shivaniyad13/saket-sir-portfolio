import { initiatives } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Initiatives() {
  return (
    <section
      id="initiatives"
      aria-labelledby="initiatives-title"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="initiatives-title"
            eyebrow="Projects & Initiatives"
            title="Programmes built to reach the last mile."
            description="From block-level adoption of government schemes to renewable energy EPC and rehabilitation technology — the work spans policy, delivery and engineering."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {initiatives.map((item, index) => (
            <Reveal key={item.name} delay={index * 70}>
              <article className="card card-hover group relative h-full overflow-hidden p-6">
                <div
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${
                    item.accent === "amber"
                      ? "from-transparent via-amber-400/60 to-transparent"
                      : "from-transparent via-teal-400/60 to-transparent"
                  }`}
                  aria-hidden="true"
                />
                <p
                  className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                    item.accent === "amber" ? "text-amber-400" : "text-teal-300"
                  }`}
                >
                  {item.tagline}
                </p>
                <h3 className="mt-2.5 font-display text-xl text-white">{item.name}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-400">
                  {item.description}
                </p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-300 transition group-hover:text-amber-300"
                  >
                    {item.hrefLabel ?? "Visit site"}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
