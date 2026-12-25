import { GraduationCap, MapPin, Terminal } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { Reveal, SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

export function About() {
  const { personal } = portfolioData

  return (
    <section id="about" className="py-14 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title={
              <>
                Learning the foundations of{' '}
                <em
                  className="text-accent-gradient font-normal italic tracking-normal"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  code, math &amp; data.
                </em>
              </>
            }
          />
        </Reveal>

        {/* Bento grid */}
        <div className="mt-8 grid min-w-0 gap-3.5 sm:mt-12 sm:gap-4 md:grid-cols-12">
          {/* Primary narrative card */}
          <Reveal className="min-w-0 md:col-span-7" delay={60}>
            <SpotlightCard className="h-full rounded-2xl p-5 sm:rounded-3xl sm:p-9">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] sm:text-[11px]">
                Overview
              </p>
              <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.7] text-[var(--fg-muted)] sm:mt-5 sm:space-y-4 sm:text-base sm:leading-[1.75]">
                {personal.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                {personal.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--fg-muted)] sm:px-3 sm:text-[11px]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right stacked Bento cards */}
          <div className="grid min-w-0 gap-3.5 sm:gap-4 md:col-span-5">
            <Reveal delay={120}>
              <SpotlightCard className="rounded-2xl p-5 sm:rounded-3xl sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] sm:h-11 sm:w-11 sm:rounded-2xl">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--fg-muted)]">
                    RGM-R26
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold tracking-tight text-[var(--fg)] sm:mt-5 sm:text-lg">
                  RGMCET, Nandyal
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                  Rajeev Gandhi Memorial College of Engineering and Technology — B.Tech CSE
                  (Data Science), Batch 2026–2030.
                </p>
                <div className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-faint)] sm:mt-4">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{personal.location}</span>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={180}>
              <SpotlightCard className="rounded-2xl p-5 sm:rounded-3xl sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 sm:h-11 sm:w-11 sm:rounded-2xl dark:text-amber-400">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Current Focus
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold tracking-tight text-[var(--fg)] sm:mt-5 sm:text-lg">
                  Mastering Python first
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                  Focusing on writing clear logic and building rock-solid fundamentals before
                  branching into data analysis and ML.
                </p>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Key facts strip */}
          <Reveal className="min-w-0 md:col-span-12" delay={200}>
            <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-4">
              {personal.highlights.map((item) => (
                <SpotlightCard
                  key={item.label}
                  className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-transform hover:-translate-y-0.5 sm:block sm:px-6 sm:py-5"
                >
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-faint)] sm:text-[11px]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[15px] font-bold tracking-tight text-[var(--fg)] sm:mt-1.5 sm:text-xl">
                      {item.value}
                    </p>
                  </div>
                  <p className="text-right text-[11.5px] text-[var(--fg-muted)] sm:mt-0.5 sm:text-left sm:text-xs">
                    {item.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
