import { useEffect, useState } from 'react'
import { Check, Copy, Play, RotateCcw, Terminal } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const TABS = [
  {
    id: 'profile',
    filename: 'suresh.py',
    raw: `student = {
    "name": "Suresh Reddy",
    "college": "RGMCET, Nandyal",
    "program": "B.Tech CSE (DS)",
    "batch": "2026-2030",
    "year": 1,
    "skills": ["Python"],
}

print(student["name"], "·", student["batch"])
print(student["college"])`,
    output: [
      'Suresh Reddy · B.Tech CSE (Data Science)',
      'RGMCET, Nandyal (2026-2030)',
      'Active stack -> Python',
    ],
  },
  {
    id: 'roadmap',
    filename: 'roadmap.py',
    raw: `focus_2026 = [
    "Python problem solving",
    "Linear Algebra & Calculus",
    "Data Structures (Sem II)",
    "Git, GitHub & Statistics",
]

for step, topic in enumerate(focus_2026, 1):
    print(f"0{step}. {topic}")`,
    output: [
      '01. Python problem solving',
      '02. Linear Algebra & Calculus',
      '03. Data Structures (Sem II)',
      '04. Git, GitHub & Statistics',
    ],
  },
]

function renderHighlightedLine(line) {
  // Simple, clean Python syntax tokenizer for crisp visual styling
  const tokens = []
  let rest = line
  let key = 0

  const patterns = [
    { type: 'string', regex: /^"[^"]*"/ },
    { type: 'fstring', regex: /^f"[^"]*"/ },
    { type: 'keyword', regex: /^(for|in|print|enumerate)\b/ },
    { type: 'number', regex: /^\b\d+\b/ },
    { type: 'punct', regex: /^[{}[\](),:=.]/ },
    { type: 'ident', regex: /^[a-zA-Z_][a-zA-Z0-9_]*/ },
    { type: 'space', regex: /^\s+/ },
  ]

  while (rest.length > 0) {
    let matched = false
    for (const { type, regex } of patterns) {
      const m = rest.match(regex)
      if (m) {
        const value = m[0]
        if (type === 'string' || type === 'fstring') {
          tokens.push(
            <span key={key++} className="text-emerald-300">
              {value}
            </span>,
          )
        } else if (type === 'keyword') {
          const isBuiltin = value === 'print' || value === 'enumerate'
          tokens.push(
            <span
              key={key++}
              className={isBuiltin ? 'text-sky-300' : 'text-amber-300'}
            >
              {value}
            </span>,
          )
        } else if (type === 'number') {
          tokens.push(
            <span key={key++} className="text-orange-300">
              {value}
            </span>,
          )
        } else if (type === 'punct') {
          tokens.push(
            <span key={key++} className="text-zinc-400">
              {value}
            </span>,
          )
        } else {
          tokens.push(
            <span key={key++} className="text-zinc-100">
              {value}
            </span>,
          )
        }
        rest = rest.slice(value.length)
        matched = true
        break
      }
    }
    if (!matched) {
      tokens.push(
        <span key={key++} className="text-zinc-300">
          {rest[0]}
        </span>,
      )
      rest = rest.slice(1)
    }
  }

  return tokens
}

function formatISTTime() {
  if (typeof window === 'undefined') return ''
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  } catch {
    return ''
  }
}

function useNandyalClock() {
  const [time, setTime] = useState(formatISTTime)

  useEffect(() => {
    const id = setInterval(() => setTime(formatISTTime()), 30000)
    return () => clearInterval(id)
  }, [])

  return time
}

export function CodeCard({ onToast }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [outputVisible, setOutputVisible] = useState(true)
  const [runKey, setRunKey] = useState(0)
  const [copied, setCopied] = useState(false)
  const istTime = useNandyalClock()

  const tab = TABS.find((t) => t.id === activeTab) || TABS[0]
  const lines = tab.raw.split('\n')

  const handleRun = () => {
    setOutputVisible(true)
    setRunKey((k) => k + 1)
  }

  const handleTabChange = (id) => {
    setActiveTab(id)
    setRunKey((k) => k + 1)
    setOutputVisible(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tab.raw)
      setCopied(true)
      onToast?.(`Copied ${tab.filename}`)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      onToast?.('Unable to copy snippet')
    }
  }

  return (
    <div className="relative min-w-0 max-w-full">
      {/* Subtle atmospheric glow behind the editor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-teal-500/20 via-sky-500/10 to-amber-500/15 blur-2xl dark:from-teal-400/20 dark:via-sky-400/10 dark:to-amber-400/10"
      />

      <div className="w-full overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0d1016] text-zinc-100 shadow-2xl shadow-black/25 dark:border-white/10">
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#121620] px-2.5 py-2 sm:px-4 sm:py-2.5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex items-center gap-1" role="tablist" aria-label="Python files">
              {TABS.map((item) => {
                const selected = item.id === activeTab
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleTabChange(item.id)}
                    className={`min-h-[30px] rounded-md px-2 py-1 font-mono text-[11px] whitespace-nowrap transition-colors sm:px-2.5 ${
                      selected
                        ? 'bg-white/10 text-white'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                    }`}
                  >
                    {item.filename}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${tab.filename}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white sm:h-7 sm:w-7"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-teal-400/15 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-300 ring-1 ring-teal-400/30 transition-all hover:bg-teal-400/25 active:scale-95 sm:min-h-0"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Run</span>
            </button>
          </div>
        </div>

        {/* Code body */}
        <div className="overflow-x-auto px-3 py-3.5 font-mono text-[10.5px] leading-[1.65] sm:px-4 sm:py-4 sm:text-[12.5px] sm:leading-6">
          {lines.map((line, i) => (
            <div key={`${activeTab}-${i}`} className="flex gap-3 whitespace-pre sm:gap-4">
              <span className="w-3.5 shrink-0 select-none text-right text-zinc-600 sm:w-4">
                {i + 1}
              </span>
              <code>{line ? renderHighlightedLine(line) : '\u00A0'}</code>
            </div>
          ))}
        </div>

        {/* Interactive faux terminal output */}
        <div className="border-t border-white/[0.08] bg-[#090b10] px-3 py-3 font-mono text-[11px] sm:px-4 sm:py-3.5 sm:text-[11.5px]">
          <div className="mb-2 flex items-center justify-between text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-teal-400" />
              <span>python3 {tab.filename}</span>
            </span>
            {outputVisible && (
              <button
                type="button"
                onClick={handleRun}
                aria-label="Re-run snippet"
                className="inline-flex items-center gap-1 text-[10.5px] text-zinc-500 transition-colors hover:text-zinc-300"
              >
                <RotateCcw className="h-3 w-3" />
                <span>re-run</span>
              </button>
            )}
          </div>
          {outputVisible && (
            <div key={runKey} className="animate-fade-up space-y-1 text-emerald-300/95">
              {tab.output.map((outLine, idx) => (
                <p key={idx} className="flex items-start gap-2">
                  <span className="select-none text-teal-500/80">&gt;</span>
                  <span>{outLine}</span>
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] bg-[#10141c] px-3 py-2 font-mono text-[10px] text-zinc-400 sm:px-4 sm:text-[10.5px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate">
              Python 3<span className="hidden sm:inline"> · Student Edition</span>
            </span>
          </span>
          <span className="shrink-0 whitespace-nowrap">
            {portfolioData.personal.location.split(',')[0]}
            {istTime ? ` · ${istTime}` : ''}
          </span>
        </div>
      </div>
    </div>
  )
}
