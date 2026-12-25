import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const offset = Math.max(180, window.innerHeight * 0.35)

      if (scrollY < 100) {
        setActiveId('top')
        return
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el && el.offsetTop - offset <= scrollY) {
          setActiveId(id)
          return
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds])

  return activeId
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return progress
}
