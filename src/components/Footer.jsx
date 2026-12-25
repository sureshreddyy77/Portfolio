import { ArrowUp } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const { personal } = portfolioData

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 sm:gap-6 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--fg)] font-mono text-[11px] font-semibold text-[var(--bg)]">
              {personal.initials}
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--fg)]">{personal.name}</p>
              <p className="font-mono text-[10.5px] text-[var(--fg-faint)] sm:text-[11px]">
                RGMCET · B.Tech CSE (DS) · {personal.timezone}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-3 border-t border-[var(--border)] pt-5 text-xs text-[var(--fg-faint)] sm:flex-row sm:items-center sm:pt-6">
          <p>
            &copy; {CURRENT_YEAR} {personal.name}. Built with React, Vite &amp; Tailwind
            CSS.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:min-h-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
