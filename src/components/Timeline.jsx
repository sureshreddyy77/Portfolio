import { useState } from 'react'
import { BookOpen, GraduationCap, MapPin, Rocket } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { Reveal, SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

const TABS = [
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'milestones', label: 'Milestones', icon: Rocket },
  { id: 'all', label: 'All' },
]

function EducationCard({ item }) {
  const [semId, setSemId] = useState(item.semesters?.[0]?.id || '')
  const activeSemester =
    item.semesters?.find((s) => s.id === semId) || item.semesters?.[0]

  return (
    <article className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[41px] top-7 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
      </span>

      <SpotlightCard className="rounded-2xl p-5 sm:rounded-3xl sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-teal-500/20 sm:h-11 sm:w-11 sm:rounded-2xl">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug tracking-tight text-[var(--fg)] sm:text-xl">
                {item.degree}
              </h3>
              <p className="mt-1 text-[13.5px] font-semibold leading-snug text-[var(--accent)] sm:text-sm">
                {item.institution}
              </p>
              {item.meta && (
                <p className="mt-1 font-mono text-[10.5px] text-[var(--fg-faint)] sm:text-[11px]">
                  {item.meta}
                </p>
              )}
            </div>
          </div>

          <span className="self-start rounded-full border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-[var(--fg)] sm:px-3.5 sm:text-xs">
            {item.period}
          </span>
        </div>

        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--fg-faint)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{item.location}</span>
        </p>

        <p className="mt-3.5 text-[13.5px] leading-relaxed text-[var(--fg-muted)] sm:mt-4 sm:text-[15px]">
          {item.summary}
        </p>

        {item.semesters?.length > 0 && activeSemester && (
          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-3.5 sm:mt-6 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--fg-muted)] sm:text-[11px]">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>1st-Year RGM-R26 Coursework</span>
              </span>

              <div
                className="grid w-full grid-cols-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 sm:inline-flex sm:w-auto"
                role="tablist"
                aria-label="Semester coursework"
              >
                {item.semesters.map((sem) => {
                  const selected = sem.id === activeSemester.id
                  return (
                    <button
                      key={sem.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSemId(sem.id)}
                      className={`min-h-[34px] rounded-md px-3 py-1 font-mono text-[11px] font-medium transition-all sm:min-h-0 ${
                        selected
                          ? 'bg-[var(--fg)] text-[var(--bg)]'
                          : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {sem.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div
              key={activeSemester.id}
              className="animate-fade-up mt-3.5 grid gap-2 sm:mt-4 sm:grid-cols-2"
            >
              {activeSemester.subjects.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[12.5px] font-medium text-[var(--fg)] sm:px-3.5 sm:text-[13px]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{subject}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </SpotlightCard>
    </article>
  )
}

function MilestoneCard({ item }) {
  return (
    <article className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[41px] top-7 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--border-strong)] bg-[var(--bg)] sm:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--fg-muted)]" />
      </span>

      <SpotlightCard className="rounded-2xl p-5 sm:rounded-3xl sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--fg)] ring-1 ring-[var(--border)] sm:rounded-2xl">
              <Rocket className="h-4.5 w-4.5 text-[var(--accent)]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold tracking-tight text-[var(--fg)] sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-0.5 text-[13px] font-medium text-[var(--accent)] sm:text-sm">
                {item.organization}
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--fg-muted)] sm:text-xs">
            {item.period}
          </span>
        </div>

        <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--fg-muted)] sm:text-sm">
          {item.summary}
        </p>

        {item.highlights?.length > 0 && (
          <ul className="mt-3.5 space-y-1.5 text-[13px] text-[var(--fg-muted)] sm:mt-4 sm:text-sm">
            {item.highlights.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </SpotlightCard>
    </article>
  )
}

export function Timeline() {
  const [activeTab, setActiveTab] = useState('education')

  const showEducation = activeTab === 'education' || activeTab === 'all'
  const showMilestones = activeTab === 'milestones' || activeTab === 'all'

  return (
    <section id="timeline" className="border-t border-[var(--border)] py-14 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <SectionHeading
              index="03"
              eyebrow="Journey"
              title="Education & Milestones"
              subtitle="Where I’m studying and the early steps of my B.Tech journey."
            />

            <div
              className="grid w-full grid-cols-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-xs sm:inline-flex sm:w-auto"
              role="tablist"
              aria-label="Timeline filter"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:min-h-0 sm:px-3.5 sm:text-[13px] ${
                      active
                        ? 'bg-[var(--fg)] text-[var(--bg)] shadow-xs'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div
          key={activeTab}
          className="animate-fade-up mt-8 space-y-4 sm:mt-12 sm:space-y-6 sm:border-l-2 sm:border-[var(--border)] sm:pl-8"
        >
          {showEducation &&
            portfolioData.education.map((item) => (
              <EducationCard key={item.institution} item={item} />
            ))}
          {showMilestones &&
            portfolioData.milestones.map((item) => (
              <MilestoneCard key={item.title} item={item} />
            ))}
        </div>
      </div>
    </section>
  )
}
