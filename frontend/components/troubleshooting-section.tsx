"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const troubleshootingIssues = [
  {
    issue: 'No checkpoints found',
    fix: [
      'Enable checkpointing in ~/.bob/settings.json:',
      '{ "general": { "checkpointing": { "enabled": true } } }',
      'Restart Bob Shell',
      'Have a conversation with Bob (generates checkpoints)',
      'Run bobsync push again',
    ],
  },
  {
    issue: 'Git remote not found',
    fix: [
      "Make sure you're inside a git repository",
      'Add a remote: git remote add origin <url>',
      'Verify: git remote get-url origin',
    ],
  },
  {
    issue: 'Wrong passphrase / decryption failed',
    fix: [
      'Your passphrase must be identical across all devices (case-sensitive)',
      'Check for leading/trailing spaces or typos',
      'If you lost it: reinstall with npx bobsync install and use a new passphrase',
    ],
  },
  {
    issue: 'GitHub authentication failed',
    fix: [
      'Using gh CLI? Run: gh auth login',
      "Using PAT? Regenerate token, ensure 'gist' scope is enabled",
      'Reinstall: npx bobsync install',
    ],
  },
]

function TroubleshootItem({ issue, fix }: typeof troubleshootingIssues[0]) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-[#481E14]/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="font-medium text-white">{issue}</span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-[#a8a8a8] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-2 border-t border-[#5a2d20]">
              <p className="text-green-400 text-sm font-medium mb-2">Fix:</p>
              {fix.map((step, i) => (
                <p key={i} className="text-[#a8a8a8] text-sm pl-4">
                  {i + 1}. {step}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function TroubleshootingSection() {
  return (
    <section id="troubleshoot" className="py-24 bg-[#1a0f0c]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-12"
        >
          Something not working?
        </motion.h2>

        {/* Issues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 mb-8"
        >
          {troubleshootingIssues.map((item, i) => (
            <TroubleshootItem key={i} {...item} />
          ))}
        </motion.div>

        {/* Quick Diagnostic Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-6 border-[#F2613F]/50"
        >
          <p className="text-[#F2613F] font-medium mb-2">💡 Quick Diagnostic Tip</p>
          <p className="text-[#a8a8a8] text-sm mb-3">
            Run <code className="text-[#F2613F] font-mono">npx bobsync@latest doctor</code> first — it checks every dependency and tells you exactly what&apos;s wrong.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
