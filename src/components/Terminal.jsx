import { useEffect, useRef, useState } from 'react'
import { profile } from '../data.js'
import Magnetic from './Magnetic.jsx'

const COMMANDS = [
  { cmd: 'whoami', target: null, hint: 'see the summary' },
  { cmd: 'cd experience', target: 'experience', hint: 'jump to work history' },
  { cmd: 'cd projects', target: 'projects', hint: 'jump to shipped products' },
  { cmd: 'cat skills.json', target: 'skills', hint: 'jump to the stack' },
  { cmd: 'open contact', target: 'contact', hint: 'get in touch' },
]

const WHOAMI_OUTPUT = [
  `${profile.name} — ${profile.role}`,
  profile.summary,
]

export default function Terminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: `session started — ${profile.name.toLowerCase().replace(' ', '.')}@portfolio:~$` },
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const runCommand = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    const match = COMMANDS.find((c) => c.cmd === trimmed.toLowerCase())
    const nextHistory = [...history, { type: 'input', text: trimmed }]

    if (trimmed.toLowerCase() === 'whoami') {
      WHOAMI_OUTPUT.forEach((line) => nextHistory.push({ type: 'output', text: line }))
    } else if (trimmed.toLowerCase() === 'help' || trimmed.toLowerCase() === 'ls') {
      nextHistory.push({ type: 'output', text: 'available commands:' })
      COMMANDS.forEach((c) => nextHistory.push({ type: 'output', text: `  ${c.cmd.padEnd(18)} # ${c.hint}` }))
    } else if (match) {
      nextHistory.push({ type: 'output', text: `→ navigating to ${match.target}...` })
    } else {
      nextHistory.push({
        type: 'error',
        text: `command not found: ${trimmed}. type "help" to see available commands.`,
      })
    }

    setHistory(nextHistory)
    setInput('')

    if (match?.target) {
      setTimeout(() => {
        document.getElementById(match.target)?.scrollIntoView({ behavior: 'smooth' })
      }, 250)
    }
  }

  const handleQuickCommand = (cmd) => runCommand(cmd)

  return (
    <div
      className="w-full max-w-2xl rounded-lg border border-ink-600 bg-ink-900/80 shadow-2xl shadow-black/50 backdrop-blur-sm scanline-noise"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-ink-600 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-xs text-muted">portfolio.sh</span>
      </div>

      <div ref={scrollRef} className="max-h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:text-sm">
        {history.map((line, i) => (
          <div
            key={i}
            className={
              line.type === 'input'
                ? 'text-paper'
                : line.type === 'error'
                ? 'text-[#FF6B6B]'
                : line.type === 'system'
                ? 'text-muted'
                : 'text-cyan-300'
            }
          >
            {line.type === 'input' ? (
              <span>
                <span className="text-amber-400">$ </span>
                {line.text}
              </span>
            ) : (
              line.text
            )}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            runCommand(input)
          }}
          className="flex items-center gap-2 pt-1"
        >
          <span className="text-amber-400">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            spellCheck="false"
            aria-label="Portfolio terminal command input"
            className="flex-1 bg-transparent text-paper outline-none placeholder:text-ink-600"
            placeholder="type a command..."
          />
          <span className="blink-cursor h-4 w-2 bg-amber-400" aria-hidden="true" />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-ink-600 px-4 py-3">
        {COMMANDS.map((c) => (
          <Magnetic
            key={c.cmd}
            strength={10}
            onClick={(e) => {
              e.stopPropagation()
              handleQuickCommand(c.cmd)
            }}
            className="rounded border border-ink-600 bg-ink-800 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-amber-500/60 hover:text-amber-400 sm:text-xs"
          >
            {c.cmd}
          </Magnetic>
        ))}
      </div>
    </div>
  )
}
