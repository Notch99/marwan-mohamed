import { ExternalLink, ArrowRight } from 'lucide-react';
import { POS_DATA, SIKKA_DATA } from '../data/portfolioData';

function ThreeScreensShowcase({
  screenshots,
}: {
  screenshots: { src: string; alt: string }[];
}) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-[#1E2A45] bg-[#131B2E] p-4 sm:p-6">
      <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-3.5 items-center">
        {screenshots.map((shot, idx) => (
          <div
            key={shot.src}
            className={`overflow-hidden rounded-xl border border-white/10 bg-[#0B0D11] shadow-lg transition duration-300 hover:-translate-y-1 ${
              idx === 1 ? 'scale-[1.03] shadow-2xl ring-1 ring-white/15' : ''
            }`}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              className="aspect-[9/18.5] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShippedAppsSection() {
  return (
    <section id="apps" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#60A5FA]">
          01 / SHIPPED APPS
        </p>
        <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#F4F5F7]">
          Shipped apps
        </h2>
      </div>

      <div className="space-y-8">
        {/* Featured App Card: Atelier Roast POS */}
        <article className="rounded-3xl border-[1.5px] border-[#3B82F6]/65 bg-[#12151C] p-6 sm:p-8 shadow-xl">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono rounded-full border border-[#3B82F6]/40 bg-[#17223B] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#60A5FA]">
                  FEATURED
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2A303E] bg-[#FFF8F1] p-2.5">
                  <img src="assets/pos-icon.svg" alt="Atelier Roast" className="h-full w-full" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F7]">
                    {POS_DATA.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3AF]">{POS_DATA.company}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#D1D5DB]">
                {POS_DATA.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {POS_DATA.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full bg-[#172033] px-3 py-1 text-xs font-medium text-[#93C5FD]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#D1D5DB]">
                {POS_DATA.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {POS_DATA.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#252A36] bg-[#0B0D11] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#stories"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-4 py-2 text-xs font-semibold text-[#0B0D11] transition hover:bg-white"
                >
                  <span>Read the case study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={POS_DATA.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2A303E] bg-[#0B0D11] px-4 py-2 text-xs font-semibold text-[#F4F5F7] transition hover:border-[#3B82F6]/60"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ThreeScreensShowcase screenshots={POS_DATA.screenshots} />
            </div>
          </div>
        </article>

        {/* Second App Card: Sikka */}
        <article
          id="sikka-app"
          className="rounded-3xl border border-[#222631] bg-[#12151C] p-6 sm:p-8 transition hover:border-[#303647]"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono rounded-full border border-[#263659] bg-[#172033] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#93C5FD]">
                  DEPI GRADUATION
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2A303E] bg-[#EEF2FF] p-2">
                  <img
                    src="assets/sikka-logo.png"
                    alt="Sikka"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F4F5F7]">
                    {SIKKA_DATA.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3AF]">{SIKKA_DATA.company}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#D1D5DB]">
                {SIKKA_DATA.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {SIKKA_DATA.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full bg-[#172033] px-3 py-1 text-xs font-medium text-[#93C5FD]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#D1D5DB]">
                {SIKKA_DATA.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {SIKKA_DATA.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#252A36] bg-[#0B0D11] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#stories"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-4 py-2 text-xs font-semibold text-[#0B0D11] transition hover:bg-white"
                >
                  <span>Read the case study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SIKKA_DATA.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2A303E] bg-[#0B0D11] px-4 py-2 text-xs font-semibold text-[#F4F5F7] transition hover:border-[#3B82F6]/60"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ThreeScreensShowcase screenshots={SIKKA_DATA.screenshots} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
