import { portfolioData } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row dark:text-zinc-400">
        <p>
          &copy; {CURRENT_YEAR} {portfolioData.personal.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="#top"
          className="font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          Back to top &uarr;
        </a>
      </div>
    </footer>
  )
}
