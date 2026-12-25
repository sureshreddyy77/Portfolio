import { useState } from 'react'
import { Code2, Compass, Sigma, Sparkles } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { Reveal, SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'current', label: 'Known' },
  { id: 'learning', label: 'Learning' },
]

function CategoryIcon({ name, className = 'h-5 w-5' }) {
  switch (name) {
    case 'code':
      return <Code2 className={className} />
    case 'sigma':
      return <Sigma className={className} />
    case 'compass':
    default:
      return <Compass className={className} />
  }
}

export function Skills() {
  const [filter, setFilter] = useState('all')

  const visibleGroups =
    filter === 'all'
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((group) => group.status === filter)

  return (
    <section
      id="skills"
      className="border-t border-[var(--border)] bg-[var(--surface-subtle)]/45 py-14 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <SectionHeading
              index="02"
              eyebrow="Skills & Learning"
              title="What I know & what’s next"
              subtitle="Honest about where I am today: solid on Python fundamentals and actively building my 1st-year CS and math base."
            />

            <div
              className="grid w-full grid-cols-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-xs sm:inline-flex sm:w-auto"
              role="tablist"
              aria-label="Filter skills"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:min-h-0 sm:px-3.5 ${
                      active
                        ? 'bg-[var(--fg)] text-[var(--bg)] shadow-xs'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3.5 sm:mt-12 sm:gap-4 md:grid-cols-12">
          {visibleGroups.map((group, idx) => {
            const isPrimary = group.status === 'current'
            const colSpan = isPrimary ? 'md:col-span-12' : 'md:col-span-6'

            return (
              <Reveal key={group.id} delay={idx * 70} className={colSpan}>
                <SpotlightCard
                  className={`h-full rounded-2xl p-5 transition-transform hover:-translate-y-0.5 sm:rounded-3xl sm:p-8 ${
                    isPrimary
                      ? 'bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-teal-500/[0.06] dark:to-teal-400/[0.07]'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                    <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl ${
                          isPrimary
                            ? 'bg-teal-500/12 text-[var(--accent)] ring-1 ring-teal-500/20'
                            : 'bg-[var(--surface-subtle)] text-[var(--fg-muted)] ring-1 ring-[var(--border)]'
                        }`}
                      >
                        <CategoryIcon name={group.icon} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold tracking-tight text-[var(--fg)] sm:text-lg">
                          {group.category}
                        </h3>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider sm:gap-1.5 sm:px-3 sm:text-[10.5px] ${
                        isPrimary
                          ? 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'border border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {isPrimary && <Sparkles className="h-3 w-3" />}
                      {group.badge}
                    </span>
                  </div>

                  {isPrimary ? (
                    <div className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-5">
                      <div className="inline-flex w-full items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 shadow-xs sm:w-auto sm:px-5 sm:py-3.5">
                        {/* Clean minimal Python mark */}
                        <svg
                          viewBox="0 0 24 24"
                          className="h-7 w-7 shrink-0"
                          aria-hidden="true"
                        >
                          <path
                            fill="#3776AB"
                            d="M11.9 2c-3.1 0-4.9 1.4-4.9 3.6v2.1h5v.9H5.3C3.1 8.6 2 10.1 2 12.6s1 3.9 3.1 3.9h1.6v-2.2c0-2.1 1.6-3.7 3.8-3.7h4.7c1.4 0 2.5-1.1 2.5-2.5V5.6C17.7 3.4 15.8 2 11.9 2Zm-2 2.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
                          />
                          <path
                            fill="#FFD43B"
                            d="M12.1 22c3.1 0 4.9-1.4 4.9-3.6v-2.1h-5v-.9h6.7c2.2 0 3.3-1.5 3.3-4s-1-3.9-3.1-3.9h-1.6v2.2c0 2.1-1.6 3.7-3.8 3.7H8.8c-1.4 0-2.5 1.1-2.5 2.5v2.5c0 2.2 1.9 3.6 5.8 3.6Zm2-2.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
                          />
                        </svg>
                        <div>
                          <p className="text-lg font-bold tracking-tight text-[var(--fg)]">
                            {group.skills[0].name}
                          </p>
                          <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--accent)]">
                            Primary Language
                          </p>
                        </div>
                      </div>
                      <p className="max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                        {group.skills[0].note}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]/40 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/70" />
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
