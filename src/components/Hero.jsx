import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { SocialIcon } from './SocialIcon'

export function Hero() {
  const { personal, socials } = portfolioData

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{personal.availability}</span>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3 w-3" />
              {personal.location}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl sm:leading-[1.08] dark:text-white">
            Hi, I&apos;m {personal.name}.
            <span className="mt-2 block text-indigo-600 dark:text-indigo-400">
              {personal.role}.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
            <a
              href="#timeline"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              View experience
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
              >
                <SocialIcon name={social.icon} className="h-4 w-4" />
                <span>{social.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* About Me */}
        <div
          id="about"
          className="mt-20 grid gap-8 rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-xs backdrop-blur-sm sm:p-8 md:grid-cols-[1.6fr_1fr] dark:border-zinc-800/80 dark:bg-zinc-900/50"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Crafting thoughtful software with clarity and care.
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {personal.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 self-center sm:grid-cols-3 md:grid-cols-1">
            {personal.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-200/70 bg-zinc-50 px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
