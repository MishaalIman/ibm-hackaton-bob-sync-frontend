"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'

const commands = [
  {
    command: 'npx bobsync@latest install',
    description: 'One-time setup wizard',
    when: 'First time on each new device',
  },
  {
    command: 'npx bobsync@latest doctor',
    description: 'Health check — verifies all systems',
    when: 'When troubleshooting or first setup',
  },
  {
    command: 'npx bobsync@latest push',
    description: 'Encrypt and upload checkpoints',
    when: 'After working with Bob on Device A',
  },
  {
    command: 'npx bobsync@latest pull',
    description: 'Download and decrypt checkpoints',
    when: 'Before starting work on Device B',
  },
  {
    command: 'npx bobsync@latest status',
    description: 'Show sync status (local vs remote)',
    when: 'Check if you\'re up to date',
  },
  {
    command: 'npx bobsync@latest list',
    description: 'List all local checkpoints',
    when: 'See what\'s available to restore',
  },
]

function CommandRow({ command, description, when }: typeof commands[0]) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <tr className="border-b border-[#5a2d20]/50 hover:bg-[#481E14]/30 transition-colors">
      <td className="py-4 px-4">
        <code className="font-mono text-sm text-[#F2613F]">{command}</code>
      </td>
      <td className="py-4 px-4 text-[#a8a8a8]">{description}</td>
      <td className="py-4 px-4 text-[#a8a8a8] hidden md:table-cell">{when}</td>
      <td className="py-4 px-4">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 text-xs rounded bg-[#481E14] hover:bg-[#5a2d20] transition-colors"
          aria-label="Copy to clipboard"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-500" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-[#a8a8a8]" />
          )}
        </button>
      </td>
    </tr>
  )
}

export function CommandsSection() {
  return (
    <section id="commands" className="py-24 bg-[#1a0f0c]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-12"
        >
          All Commands
        </motion.h2>

        {/* Command Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#5a2d20] bg-[#481E14]/50">
                  <th className="py-3 px-4 text-left text-sm font-semibold text-white">Command</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-white">What It Does</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-white hidden md:table-cell">When to Use</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-white w-16">Copy</th>
                </tr>
              </thead>
              <tbody>
                {commands.map((cmd, i) => (
                  <CommandRow key={i} {...cmd} />
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
