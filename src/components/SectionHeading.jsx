import { useReveal } from '../hooks/useReveal'

export function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

export function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)] sm:mb-4 sm:gap-2.5 sm:px-3 sm:text-[11px] ${
          centered ? 'mx-auto' : ''
        }`}
      >
        <span className="text-[var(--accent)]">{index}</span>
        <span className="h-3 w-px bg-[var(--border-strong)]" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className="text-[1.6rem] font-black italic leading-[1.16] tracking-[-0.025em] text-[var(--fg)] sm:text-[2.15rem] lg:text-[2.45rem] lg:leading-[1.12]"
        style={{ fontFamily: 'var(--font-strong)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--fg-muted)] sm:mt-4 sm:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
