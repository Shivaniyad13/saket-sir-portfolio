import { experience, type Role } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const kindLabel: Record<Role["kind"], string> = {
  nonprofit: "Non-profit",
  government: "Government",
  venture: "Enterprise",
  research: "Research",
  initiative: "Initiative",
};

const kindTone: Record<Role["kind"], string> = {
  nonprofit: "border-amber-400/30 bg-amber-400/[0.08] text-amber-300",
  government: "border-teal-400/30 bg-teal-400/[0.08] text-teal-300",
  venture: "border-white/15 bg-white/[0.05] text-slate-300",
  research: "border-white/15 bg-white/[0.05] text-slate-300",
  initiative: "border-amber-400/25 bg-amber-400/[0.06] text-amber-300/90",
};

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="Experience"
            title="Two decades across institutions, enterprise and the field."
            description="Six roles held concurrently and sequentially — from neuroscience research at AIIMS to leading a national non-profit and mentoring innovation at NITI Aayog."
          />
        </Reveal>

        <ol className="timeline-rail relative mt-14 space-y-4 pl-6 md:pl-10">
          {experience.map((role, index) => (
            <Reveal as="li" key={`${role.company}-${role.role}`} delay={index * 60}>
              <article className="group relative">
                <span
                  className={`absolute -left-6 top-6 h-2.5 w-2.5 rounded-full ring-4 ring-ink-950 md:-left-10 ${
                    role.current ? "bg-amber-400" : "bg-slate-600"
                  }`}
                  aria-hidden="true"
                />
                <div className="card card-hover p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold leading-snug text-white">
                        {role.role}
                      </h3>
                      <p className="mt-1 text-[13.5px] text-slate-400">
                        {role.href ? (
                          <a
                            href={role.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition hover:text-amber-300"
                          >
                            {role.company}
                          </a>
                        ) : (
                          role.company
                        )}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider ${kindTone[role.kind]}`}
                      >
                        {kindLabel[role.kind]}
                      </span>
                      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">
                        {role.start} — {role.end}
                      </span>
                    </div>
                  </div>

                  {role.summary && (
                    <p className="mt-3.5 text-[13.5px] leading-relaxed text-slate-400">
                      {role.summary}
                    </p>
                  )}

                  {role.highlights && (
                    <ul className="mt-3.5 space-y-1.5">
                      {role.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400"
                        >
                          <span
                            className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-400/70"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {role.tenure && (
                    <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-slate-600">
                      {role.tenure}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
