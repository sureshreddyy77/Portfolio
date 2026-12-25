import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { useActiveSection, useScrollProgress } from '../hooks/useActiveSection'

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'timeline', label: 'Education', href: '#timeline' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const SECTION_IDS = navLinks.map((l) => l.id)

export function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  const progress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <>
      {/* Subtle top scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Subtle backdrop scrim for mobile menu */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] md:hidden dark:bg-black/50"
        />
      )}

      <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-[max(0.625rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex h-13 max-w-5xl items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:h-14 sm:px-4 ${
            scrolled || mobileOpen
              ? 'surface-elevated shadow-lg shadow-black/[0.04] dark:shadow-black/35'
              : 'border border-transparent bg-transparent'
          }`}
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="group flex min-w-0 items-center gap-2.5 text-[13.5px] font-semibold tracking-tight text-[var(--fg)] sm:text-sm"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--fg)] font-mono text-[11px] font-semibold text-[var(--bg)] transition-transform duration-200 group-hover:scale-105">
              {portfolioData.personal.initials}
              <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-emerald-500" />
            </span>
            <span className="truncate">{portfolioData.personal.name}</span>
          </a>

          <nav
            className="hidden items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 p-1 backdrop-blur-sm md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const active = activeId === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[var(--fg)] text-[var(--bg)] shadow-xs'
                      : 'text-[var(--fg-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] lg:inline-flex"
            >
              <span>Say hi</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--fg)] active:scale-95 sm:h-9 sm:w-9"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] active:scale-95 md:hidden"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            className="animate-fade-up surface-elevated mx-auto mt-2 max-w-5xl rounded-2xl p-2 shadow-xl shadow-black/15 md:hidden dark:shadow-black/60"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = activeId === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      active
                        ? 'bg-[var(--fg)] text-[var(--bg)]'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    )}
                  </a>
                )
              })}
              <div className="mt-1 border-t border-[var(--border)] pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)]"
                >
                  <span>Say hi</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
