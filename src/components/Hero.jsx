import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { CodeCard } from './CodeCard'
import { SocialIcon } from './SocialIcon'

export function Hero({ onToast }) {
  const { personal, socials, marqueeItems } = portfolioData
  const [emailCopied, setEmailCopied] = useState(false)

  const handleEmailClick = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setEmailCopied(true)
      onToast?.('Email copied to clipboard')
      setTimeout(() => setEmailCopied(false), 2000)
    } catch {
      onToast?.('Scrolling to contact section')
    }
  }

  return (
    <section id="top" className="relative overflow-hidden pt-20 sm:pt-36">
      {/* Dot matrix & soft atmospheric washes */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-500/12 blur-[90px] sm:h-96 sm:w-96 sm:blur-[100px] dark:bg-teal-400/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-64 w-64 rounded-full bg-sky-500/10 blur-[90px] sm:h-80 sm:w-80 sm:blur-[100px] dark:bg-sky-400/10"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-24">
        <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.95fr] lg:gap-10">
          {/* Left editorial column */}
          <div className="min-w-0">
            <div className="hero-stagger-1 mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1.5 text-[11px] font-medium text-[var(--fg-muted)] shadow-xs backdrop-blur-sm sm:mb-7 sm:px-3.5 sm:text-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[var(--fg)]">{personal.availability}</span>
              <span className="hidden text-[var(--border-strong)] sm:inline">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                Nandyal, AP
              </span>
            </div>

            <h1
              className="hero-stagger-2 text-[1.95rem] font-black italic leading-[1.08] tracking-[-0.025em] text-[var(--fg)] sm:text-[3.35rem] lg:text-[3.65rem]"
              style={{ fontFamily: 'var(--font-strong)' }}
            >
              Hi, I&apos;m {personal.firstName}{' '}
              <span className="text-[var(--fg)]">{personal.lastName}.</span>
              <span className="mt-2 block text-[1.28rem] font-extrabold italic leading-[1.2] tracking-[-0.02em] text-[var(--fg-muted)] sm:mt-2.5 sm:text-[2.15rem] lg:text-[2.25rem]">
                Studying{' '}
                <span className="text-accent-gradient inline-block pr-1 font-black">
                  Data Science
                </span>{' '}
                &amp; Python.
              </span>
            </h1>

            <p className="hero-stagger-3 mt-4 max-w-xl text-[14.5px] leading-relaxed text-[var(--fg-muted)] sm:mt-6 sm:text-[17px]">
              {personal.tagline}
            </p>

            <div className="hero-stagger-4 mt-6 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--fg)] px-4 py-3 text-[13.5px] font-semibold whitespace-nowrap text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 sm:px-5 sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 transition-transform group-hover:-rotate-6" />
                <span>Get in touch</span>
              </a>
              <a
                href="#timeline"
                className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-[13.5px] font-semibold whitespace-nowrap text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-subtle)] active:translate-y-0 sm:gap-2 sm:px-5 sm:text-sm"
              >
                <span>View education</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="hero-stagger-5 mt-5 flex flex-wrap items-center gap-2 min-[360px]:grid min-[360px]:grid-cols-3 sm:mt-8 sm:flex sm:flex-wrap sm:gap-2.5">
              {socials.map((social) => {
                const isEmail = social.url.startsWith('mailto:')
                return (
                  <a
                    key={social.name}
                    href={isEmail ? '#contact' : social.url}
                    target={isEmail ? undefined : '_blank'}
                    rel={isEmail ? undefined : 'noreferrer'}
                    onClick={isEmail ? handleEmailClick : undefined}
                    className="group inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-3 py-2 text-[11.5px] font-medium whitespace-nowrap text-[var(--fg-muted)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:min-h-0 sm:flex-none sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    {isEmail && emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span className="truncate text-emerald-600 dark:text-emerald-400">
                          Copied
                        </span>
                      </>
                    ) : (
                      <>
                        <SocialIcon name={social.icon} className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{social.name}</span>
                        {isEmail ? (
                          <Copy className="hidden h-3 w-3 shrink-0 opacity-50 transition-opacity group-hover:opacity-100 sm:inline" />
                        ) : (
                          <ArrowUpRight className="hidden h-3 w-3 shrink-0 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 sm:inline" />
                        )}
                      </>
                    )}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right interactive Python card */}
          <div className="hero-stagger-4 min-w-0 max-w-full lg:w-full lg:justify-self-end">
            <CodeCard onToast={onToast} />
          </div>
        </div>
      </div>

      {/* Subtle architectural marquee strip */}
      <div className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/55 py-2.5 backdrop-blur-sm sm:py-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-16"
        />
        <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-muted)] sm:gap-8 sm:text-[11.5px]">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 sm:gap-8">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
