import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(prefersReducedMotion)

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -12px 0px', ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
    // options is intentionally ignored after mount to avoid re-creating the observer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  return [ref, visible]
}
