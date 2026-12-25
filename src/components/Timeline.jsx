import { useState } from 'react'
import { GraduationCap, MapPin, Rocket } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

export function Timeline() {
  const [activeTab, setActiveTab] = useState('education')

  const items =
    activeTab === 'education' ? portfolioData.education : portfolioData.milestones

  return (
    <section
      id="timeline"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Journey
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Education &amp; Milestones
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Where I&apos;m studying and the early steps of my tech journey.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-xl border border-zinc-200 bg-zinc-100 p-1 sm:self-auto dark:border-zinc-800 dark:bg-zinc-900"
            role="tablist"
            aria-label="Timeline filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeTab === 'education'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Education
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'milestones'}
              onClick={() => setActiveTab('milestones')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                activeTab === 'milestones'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <Rocket className="h-4 w-4" />
              Milestones
            </button>
          </div>
        </div>

        <div className="mt-12 space-y-6 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
          {items.map((item, idx) => (
            <article key={idx} className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-600 bg-zinc-50 sm:-left-[39px] dark:border-indigo-400 dark:bg-[#09090b]" />

              <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-zinc-700">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                      {item.degree || item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {item.institution || item.organization}
                    </p>
                    {item.meta && (
                      <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.meta}
                      </p>
                    )}
                  </div>

                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>

                {item.location && (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                {item.highlights?.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.highlights.map((point, pointIdx) => (
                      <li key={pointIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/70 dark:bg-indigo-400/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
