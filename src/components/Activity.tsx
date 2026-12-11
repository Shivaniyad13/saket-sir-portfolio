import { profile } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const focusAreas = [
  {
    title: "Government schemes & citizen awareness",
    body: "Mission Bharat's mass-awareness work on central and state schemes, so entitlements actually reach the people they were designed for.",
  },
  {
    title: "Block adoption & adaptation",
    body: "A block-level model for adopting and adapting programmes to local realities — the delivery layer between policy and the village.",
  },
  {
    title: "Rehabilitation & assistive technology",
    body: "Research and product work at Khushi Centre and GRS India Group across rehabilitation, nursing and assistive devices.",
  },
  {
    title: "Renewable energy for small industry",
    body: "Solar, micro-hydro and waste-to-energy systems — design, manufacturing, EPC and maintenance for decentralised power.",
  },
  {
    title: "Innovation mentoring",
    body: "Mentoring young innovators through the Atal Innovation Mission at NITI Aayog since 2020.",
  },
  {
    title: "Peace, prosperity & resilience",
    body: "Sampark se Siddhi — bringing fellow citizens together around long-horizon community resilience.",
  },
];

export default function Activity() {
  return (
    <section
      id="activity"
      aria-labelledby="activity-title"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="activity-title"
            eyebrow="Activity & Focus"
            title="What the work looks like week to week."
            description="Themes that run through recent posts and programme work on LinkedIn."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, index) => (
            <Reveal key={area.title} delay={index * 50}>
              <article className="card card-hover h-full p-5">
                <span className="text-[11px] font-semibold tabular-nums text-amber-400/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[14px] font-semibold leading-snug text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{area.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-400/20 bg-gradient-to-r from-amber-400/[0.07] to-transparent p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[14px] font-semibold text-white">
                Read the latest posts and updates
              </p>
              <p className="mt-1 text-[13px] text-slate-400">
                Recent activity, commentary and programme updates live on LinkedIn.
              </p>
            </div>
            <a
              href={profile.links.activity}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              View LinkedIn activity
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
