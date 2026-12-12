import Image from "next/image";
import { profile } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Copy */}
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                Non-profit leadership · Policy · Nation-building
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
                Saket Mani
                <br />
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-teal-300 bg-clip-text text-transparent">
                  Trivedi
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
                {profile.tagline}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/[0.08] px-3.5 py-1.5 text-[12.5px] font-medium text-amber-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
                  </span>
                  {profile.currentTitle} · {profile.currentOrg}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12.5px] text-slate-400">
                  {profile.headline}
                </span>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#experience"
                  className="btn-primary"
                >
                  View experience
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                  </svg>
                  LinkedIn profile
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.07] pt-8 sm:grid-cols-4">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-display text-2xl text-white sm:text-[1.75rem]">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-[11.5px] uppercase tracking-[0.12em] text-slate-500">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Portrait */}
          <Reveal delay={160} className="relative mx-auto w-full max-w-[380px] lg:max-w-none">
            <div className="relative">
              <div
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-amber-400/20 via-transparent to-teal-400/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="portrait-glow relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-ink-850">
                <Image
                  src="/saket-portrait.jpeg"
                  alt="Portrait of Saket Mani Trivedi"
                  width={600}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="h-auto w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/85 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink-950/70 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-[12.5px] font-semibold text-white">{profile.name}</p>
                    <p className="text-[11px] text-slate-400">President · KCRR</p>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-amber-300">
                    Since 2008
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
