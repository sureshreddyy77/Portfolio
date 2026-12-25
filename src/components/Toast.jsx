import { Check } from 'lucide-react'

export function Toast({ message }) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[100] flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#111318] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white shadow-xl shadow-black/20 sm:bottom-6 sm:px-4 sm:py-2.5 sm:text-sm dark:bg-zinc-100 dark:text-zinc-950"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 dark:bg-emerald-600/15 dark:text-emerald-700">
        <Check className="h-3.5 w-3.5" />
      </span>
      <span>{message}</span>
    </div>
  )
}
