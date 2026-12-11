import { skillGroups } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Skills"
            title="A toolkit spanning management, health and policy."
            description="Twenty listed competencies, grouped by the kind of problem they solve."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      index % 2 === 0 ? "bg-amber-400" : "bg-teal-400"
                    }`}
                    aria-hidden="true"
                  />
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="chip">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
