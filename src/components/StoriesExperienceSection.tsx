import { ENGINEERING_STORIES, EXPERIENCE_ITEMS } from '../data/portfolioData';

export function StoriesExperienceSection() {
  return (
    <>
      {/* 02 / CASE STUDIES — Engineering Stories (3x2 Grid) */}
      <section id="stories" className="border-t border-[#1E222B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              02 / CASE STUDIES
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#F4F5F7]">
              Engineering stories
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_STORIES.map((story) => (
              <article
                key={story.id}
                className={`flex flex-col justify-between rounded-[18px] p-6 transition ${
                  story.muted
                    ? 'border border-[#2C323F] bg-[#1E232E] text-[#F4F5F7]'
                    : story.featured
                      ? 'border-[1.5px] border-[#3B82F6]/65 bg-[#12151C]'
                      : 'border border-[#222631] bg-[#12151C] hover:border-[#303646]'
                }`}
              >
                <div>
                  <h3
                    className={`font-display text-xl font-bold ${
                      story.muted ? 'text-[#F4F5F7]' : 'text-[#60A5FA]'
                    }`}
                  >
                    {story.headline}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#F4F5F7]">
                    {story.subtitle}
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="font-semibold text-[#F4F5F7]">Challenge: </span>
                    <span className="text-[#9CA3AF]">{story.challenge}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#F4F5F7]">Approach: </span>
                    <span className="text-[#9CA3AF]">{story.approach}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#F4F5F7]">Result: </span>
                    <span className="text-[#9CA3AF]">{story.result}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / EXPERIENCE — Vertical Timeline */}
      <section id="experience" className="border-t border-[#1E222B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              03 / EXPERIENCE
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#F4F5F7]">
              Experience &amp; Training
            </h2>
          </div>

          <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[1.5px] before:bg-[#252A36]">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.role} className="relative pl-8 sm:pl-10">
                <span
                  className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 ${
                    item.current
                      ? 'border-[#3B82F6] bg-[#3B82F6] shadow-[0_0_0_4px_rgba(59,130,246,0.18)]'
                      : 'border-[#4B5563] bg-[#0B0D11]'
                  }`}
                />

                <div className="rounded-2xl border border-[#222631] bg-[#12151C] p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F4F5F7]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#60A5FA]">{item.org}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs font-semibold text-[#D1D5DB]">
                        {item.period}
                      </p>
                      <p className="mt-0.5 text-xs text-[#9CA3AF]">{item.location}</p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#9CA3AF]">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
