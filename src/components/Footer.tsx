import { profile } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-14">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-400 text-[11px] font-bold text-ink-950">
                SMT
              </span>
              <div>
                <p className="text-[14px] font-semibold text-white">{profile.name}</p>
                <p className="text-[12px] text-slate-500">{profile.currentTitle} · KCRR</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-500">
              {profile.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Profile
              </p>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li>
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-amber-300">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={profile.links.x} target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-amber-300">
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a href={profile.links.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-amber-300">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Organisations
              </p>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li>
                  <a href={profile.links.khushi} target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-amber-300">
                    Khushi Centre
                  </a>
                </li>
                <li>
                  <a href={profile.links.missionBharat} target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-amber-300">
                    Mission Bharat
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Sections
              </p>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li><a href="#about" className="text-slate-400 transition hover:text-amber-300">About</a></li>
                <li><a href="#experience" className="text-slate-400 transition hover:text-amber-300">Experience</a></li>
                <li><a href="#skills" className="text-slate-400 transition hover:text-amber-300">Skills</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-[11.5px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
