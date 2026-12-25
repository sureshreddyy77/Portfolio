import { portfolioData } from '../data/portfolio'

export function Skills() {
  return (
    <section id="skills" className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Skills &amp; Learning
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            What I know &amp; what I&apos;m learning
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            Focused on Python right now while building core computer science and data science fundamentals.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {portfolioData.skillGroups.map((group) => (
            <div
              key={group.category}
              className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  {group.category}
                </h3>
                {group.status === 'learning' && (
                  <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                    Learning
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
