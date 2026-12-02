import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { DEVELOPER, SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsContactFooter() {
  return (
    <>
      {/* 04 / SKILLS — 6-Card Grid + 2-Col Education & Workflow Row */}
      <section id="skills" className="border-t border-[#1E222B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              04 / SKILLS
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#F4F5F7]">
              Skills
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-[18px] border border-[#222631] bg-[#12151C] p-5 sm:p-6"
              >
                <h3 className="text-sm font-bold text-[#F4F5F7] mb-3.5">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#252A36] bg-[#0E1117] px-2.5 py-1 font-mono text-xs text-[#D1D5DB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {/* Education */}
            <div className="flex flex-col justify-between rounded-[20px] border border-[#222631] bg-[#12151C] p-6">
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  EDUCATION
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <img
                    src={DEVELOPER.aboutPhotoPath}
                    alt={DEVELOPER.name}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-[#2A303D] object-cover object-top"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F4F5F7]">
                      Faculty of Commerce (English Section)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#60A5FA]">
                      Beni Suef University · 2025 – 2029
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#9CA3AF]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>Major: Accounting (Grade: Good)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>DEPI Graduation Project: Sikka — Carpooling Services App</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Workflow */}
            <div className="rounded-[20px] border border-[#263659] bg-[#131C2E] p-6">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                MOBILE ENGINEERING WORKFLOW
              </p>
              <h3 className="font-display mt-2 text-lg font-bold text-[#F4F5F7]">
                Pixel-accurate UI meets reactive Flutter architecture
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-xl border border-[#243252] bg-[#0E1422] p-3">
                  <p className="font-mono font-semibold text-[#93C5FD]">UI Craft</p>
                  <p className="mt-1 text-[#9CA3AF]">
                    Clean mobile designs to responsive RTL/LTR widgets
                  </p>
                </div>
                <div className="rounded-xl border border-[#243252] bg-[#0E1422] p-3">
                  <p className="font-mono font-semibold text-[#93C5FD]">State Flow</p>
                  <p className="mt-1 text-[#9CA3AF]">
                    BLoC/Cubit &amp; clean Repo separation
                  </p>
                </div>
                <div className="rounded-xl border border-[#243252] bg-[#0E1422] p-3">
                  <p className="font-mono font-semibold text-[#93C5FD]">Live Data</p>
                  <p className="mt-1 text-[#9CA3AF]">
                    Firebase Firestore, Supabase &amp; REST
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-16">
        <div className="rounded-[24px] border border-[#222631] bg-[#11141B] p-7 sm:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
            05 / CONTACT
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold text-[#F4F5F7]">
            Looking for a Junior Flutter Developer? Let&apos;s talk.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#9CA3AF]">
            Open to junior mobile developer roles, internships, and collaborative Flutter projects in Cairo or remotely.
          </p>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#252A36] bg-[#0B0D11] p-4 transition hover:border-[#3B82F6]/60"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                <span>EMAIL</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:text-white" />
              </div>
              <p className="mt-3 truncate text-xs sm:text-sm font-semibold text-[#F4F5F7]">
                {DEVELOPER.email}
              </p>
            </a>

            <a
              href={DEVELOPER.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#252A36] bg-[#0B0D11] p-4 transition hover:border-[#3B82F6]/60"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                <span>PHONE / WHATSAPP</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:text-white" />
              </div>
              <p className="mt-3 truncate text-xs sm:text-sm font-semibold text-[#F4F5F7]">
                {DEVELOPER.phoneDisplay}
              </p>
            </a>

            <a
              href={DEVELOPER.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#252A36] bg-[#0B0D11] p-4 transition hover:border-[#3B82F6]/60"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:text-white" />
              </div>
              <p className="mt-3 truncate text-xs sm:text-sm font-semibold text-[#F4F5F7]">
                marwan-mohamed
              </p>
            </a>

            <a
              href={DEVELOPER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#252A36] bg-[#0B0D11] p-4 transition hover:border-[#3B82F6]/60"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:text-white" />
              </div>
              <p className="mt-3 truncate text-xs sm:text-sm font-semibold text-[#F4F5F7]">
                @Notch99
              </p>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-6 py-3 text-sm font-semibold text-[#0B0D11] transition hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email me</span>
            </a>

            <a
              href={DEVELOPER.cvPath}
              download="Marwan-Mohamed-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A303D] bg-[#0B0D11] px-6 py-3 text-sm font-semibold text-[#F4F5F7] transition hover:border-[#4B5563]"
            >
              <Download className="h-4 w-4" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1E222B] py-7">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 text-xs text-[#9CA3AF]">
          <p className="font-mono">© 2026 Marwan Mohamed</p>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span>Junior Mobile Developer · Flutter &amp; Dart · Cairo, Egypt</span>
            <a
              href={DEVELOPER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#60A5FA] hover:underline"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
