import { useRef } from 'react'

export function SpotlightCard({
  as: Tag = 'div',
  className = '',
  children,
  ...props
}) {
  const cardRef = useRef(null)

  const handleMouseMove = (event) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`surface-card spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
