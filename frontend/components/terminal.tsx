"use client"

import { useState, useEffect, useRef } from 'react'
import { Check, Copy } from 'lucide-react'

interface TerminalWindowProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function TerminalWindow({ title, children, className = '' }: TerminalWindowProps) {
  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-header">
        <div className="terminal-dot red" />
        <div className="terminal-dot yellow" />
        <div className="terminal-dot green" />
        <span className="ml-4 text-xs text-[#a8a8a8] font-mono">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm">{children}</div>
    </div>
  )
}

interface TypewriterTextProps {
  text: string
  delay?: number
  onComplete?: () => void
  className?: string
}

export function TypewriterText({ text, delay = 0, onComplete, className = '' }: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      let index = 0
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1))
          index++
        } else {
          clearInterval(interval)
          setIsComplete(true)
          onComplete?.()
        }
      }, 30)

      return () => clearInterval(interval)
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, delay, onComplete])

  return (
    <span className={className}>
      {displayedText}
      {!isComplete && <span className="cursor text-[#F2613F]">▌</span>}
    </span>
  )
}

interface CopyButtonProps {
  text: string
  className?: string
}

export function CopyButton({ text, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1 px-2 py-1 text-xs rounded bg-[#481E14] hover:bg-[#5a2d20] transition-colors ${className}`}
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-green-500" />
          <span className="text-green-500">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#a8a8a8]" />
          <span className="text-[#a8a8a8]">Copy</span>
        </>
      )}
    </button>
  )
}

interface CodeBlockProps {
  code: string
  showLineNumbers?: boolean
  className?: string
}

export function CodeBlock({ code, showLineNumbers = false, className = '' }: CodeBlockProps) {
  const lines = code.split('\n')

  return (
    <div className={`relative terminal ${className}`}>
      <div className="terminal-header justify-between">
        <div className="flex items-center gap-2">
          <div className="terminal-dot red" />
          <div className="terminal-dot yellow" />
          <div className="terminal-dot green" />
        </div>
        <CopyButton text={code} />
      </div>
      <div className="p-4 font-mono text-sm overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            {showLineNumbers && (
              <span className="select-none text-[#5a2d20] mr-4 w-6 text-right">{i + 1}</span>
            )}
            <span className="text-[#f5f5f5]">{line}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

interface TerminalOutputProps {
  command: string
  output: React.ReactNode
  className?: string
}

export function TerminalOutput({ command, output, className = '' }: TerminalOutputProps) {
  return (
    <div className={`relative terminal ${className}`}>
      <div className="terminal-header justify-between">
        <div className="flex items-center gap-2">
          <div className="terminal-dot red" />
          <div className="terminal-dot yellow" />
          <div className="terminal-dot green" />
        </div>
        <CopyButton text={command} />
      </div>
      <div className="p-4 font-mono text-sm space-y-2">
        <div className="flex items-start">
          <span className="text-[#F2613F] mr-2">$</span>
          <span className="text-white">{command}</span>
        </div>
        <div className="text-[#a8a8a8]">{output}</div>
      </div>
    </div>
  )
}
