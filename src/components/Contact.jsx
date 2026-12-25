import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, RotateCcw, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { Reveal, SectionHeading } from './SectionHeading'
import { SocialIcon } from './SocialIcon'
import { SpotlightCard } from './SpotlightCard'

const MAX_MESSAGE_LENGTH = 1000

export function Contact({ onToast }) {
  const { personal, socials } = portfolioData
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [messageCopied, setMessageCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      onToast?.('Email copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      onToast?.('Could not copy email')
    }
  }

  const subjectText = `Portfolio inquiry from ${form.name.trim() || 'a visitor'}`
  const bodyText = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personal.email,
  )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`
  const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
    subjectText,
  )}&body=${encodeURIComponent(bodyText)}`

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${personal.email}\nSubject: ${subjectText}\n\n${bodyText}`,
      )
      setMessageCopied(true)
      onToast?.('Message copied to clipboard')
      setTimeout(() => setMessageCopied(false), 2000)
    } catch {
      onToast?.('Could not copy message')
    }
  }

  const handleFieldChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    onToast?.('Message ready to send')
  }

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' })
    setSubmitted(false)
    setMessageCopied(false)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface-subtle)]/45 py-14 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-teal-500/10 blur-[90px] sm:h-80 sm:w-80 sm:blur-[100px] dark:bg-teal-400/10"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[0.95fr_1.1fr] lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Contact"
                title={
                  <>
                    Let&apos;s{' '}
                    <em
                      className="text-accent-gradient font-normal italic tracking-normal"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      connect.
                    </em>
                  </>
                }
                subtitle="Always happy to chat with fellow students, collaborators, and mentors about Python, data science, or future projects."
              />
            </Reveal>

            <Reveal delay={80}>
              <SpotlightCard className="mt-6 rounded-2xl p-4 sm:mt-8 sm:p-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-faint)]">
                  Direct Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-2.5 sm:mt-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-w-0 truncate text-left text-[13.5px] font-semibold text-[var(--fg)] transition-colors hover:text-[var(--accent)] sm:text-[15px]"
                  >
                    {personal.email}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] transition-all hover:bg-[var(--fg)] hover:text-[var(--bg)] active:scale-95 sm:min-h-0 sm:px-3"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-4 space-y-2.5">
                {socials.map((social) => {
                  const isEmail = social.url.startsWith('mailto:')
                  const accentClass =
                    social.icon === 'instagram'
                      ? 'group-hover:bg-pink-500/10 group-hover:text-pink-600 dark:group-hover:text-pink-400'
                      : social.icon === 'github'
                        ? 'group-hover:bg-zinc-900/10 group-hover:text-[var(--fg)] dark:group-hover:bg-white/10'
                        : 'group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]'

                  const content = (
                    <>
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--fg-muted)] transition-colors ${accentClass}`}
                        >
                          <SocialIcon name={social.icon} className="h-4.5 w-4.5" />
                        </span>
                        <span className="flex flex-col text-left">
                          <span className="text-sm font-semibold text-[var(--fg)]">
                            {social.name}
                          </span>
                          <span className="font-mono text-[11.5px] text-[var(--fg-muted)]">
                            {social.label}
                          </span>
                        </span>
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--fg-faint)] transition-all group-hover:bg-[var(--surface-subtle)] group-hover:text-[var(--fg)]">
                        {isEmail ? (
                          <Copy className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        )}
                      </span>
                    </>
                  )

                  if (isEmail) {
                    return (
                      <SpotlightCard
                        key={social.name}
                        as="button"
                        type="button"
                        onClick={handleCopyEmail}
                        className="group flex w-full items-center justify-between rounded-2xl px-4 py-3.5 transition-transform hover:-translate-y-0.5"
                      >
                        {content}
                      </SpotlightCard>
                    )
                  }

                  return (
                    <SpotlightCard
                      key={social.name}
                      as="a"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl px-4 py-3.5 transition-transform hover:-translate-y-0.5"
                    >
                      {content}
                    </SpotlightCard>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="min-w-0">
            <SpotlightCard className="rounded-2xl p-5 shadow-sm sm:rounded-3xl sm:p-8">
              <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] sm:rounded-2xl">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-tight text-[var(--fg)]">
                    Send a message
                  </h3>
                  <p className="text-xs text-[var(--fg-muted)]">
                    Prepares an email via Gmail, copy, or your mail app.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleFieldChange('name')}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-4 py-3 text-base text-[var(--fg)] outline-none transition-all placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:ring-3 focus:ring-teal-500/15 sm:py-2.5 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleFieldChange('email')}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-4 py-3 text-base text-[var(--fg)] outline-none transition-all placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:ring-3 focus:ring-teal-500/15 sm:py-2.5 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold text-[var(--fg)]"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[10.5px] text-[var(--fg-faint)]">
                      {form.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    required
                    value={form.message}
                    onChange={handleFieldChange('message')}
                    placeholder="Say hello, share a study idea, or ask a question..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-4 py-3 text-base leading-relaxed text-[var(--fg)] outline-none transition-all placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:ring-3 focus:ring-teal-500/15 sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--fg)] px-5 py-3.5 text-sm font-semibold text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Send message</span>
                </button>

                {submitted && (
                  <div className="animate-fade-up rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.08] p-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                          Ready to send to {personal.email}
                        </p>
                        <p className="mt-0.5 text-xs text-emerald-700/90 dark:text-emerald-300/80">
                          Pick how you&apos;d like to send your prepared message:
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface)]/70 hover:text-[var(--fg)]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Clear</span>
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                      >
                        <span>Open in Gmail</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/10 dark:text-emerald-300"
                      >
                        {messageCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy message</span>
                          </>
                        )}
                      </button>
                      <a
                        href={mailtoUrl}
                        className="rounded-xl px-2 py-1.5 text-xs font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-white"
                      >
                        Mail app
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
