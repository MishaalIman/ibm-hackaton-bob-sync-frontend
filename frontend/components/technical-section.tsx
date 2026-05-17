"use client"

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

export function TechnicalSection() {
  return (
    <section id="how-it-works" className="py-24 bg-[#1a0f0c]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-4"
        >
          How It Works Under the Hood
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-[#a8a8a8] mb-12"
        >
          For the engineers who want to know exactly what&apos;s happening.
        </motion.p>

        {/* Data Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="terminal mb-12"
        >
          <div className="terminal-header">
            <div className="terminal-dot red" />
            <div className="terminal-dot yellow" />
            <div className="terminal-dot green" />
            <span className="ml-4 text-xs text-[#a8a8a8] font-mono">data-flow.txt</span>
          </div>
          <div className="p-4 md:p-6 font-mono text-xs md:text-sm overflow-x-auto">
            <pre className="text-[#a8a8a8] whitespace-pre">
{`LOCAL DEVICE                    CLOUD                    REMOTE DEVICE
─────────────                   ─────                    ─────────────
Bob Checkpoints                                          Empty Bob
~/.bob/tmp/<hash>/                                       ~/.bob/tmp/<hash>/
checkpoints/*.json                                       checkpoints/
        │                                                        ▲
        ▼                                                        │
   Compress                                                 Decompress
   (tar.gz)                  Private Gist                  (tar.gz)
        │                    (Encrypted)                         ▲
        ▼                         │                              │
   Encrypt    ──────────────────▶ │ ──────────────────────▶  Decrypt
   (AES-256)                                                 (AES-256)`}
            </pre>
          </div>
        </motion.div>

        {/* What Gets Synced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
              <Check className="w-5 h-5" />
              What Gets Synced
            </h3>
            <ul className="space-y-2 text-[#a8a8a8]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Bob checkpoint JSON files</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Conversation history</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Tool call logs & decisions</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>Project context understanding</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span>File modifications Bob made</span>
              </li>
            </ul>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-[#a8a8a8] mb-4 flex items-center gap-2">
              <X className="w-5 h-5" />
              Not Synced (Phase 2)
            </h3>
            <ul className="space-y-2 text-[#a8a8a8]">
              <li className="flex items-start gap-2">
                <X className="w-4 h-4 text-[#5a2d20] mt-1 flex-shrink-0" />
                <span>Shadow git repository (too large)</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="w-4 h-4 text-[#5a2d20] mt-1 flex-shrink-0" />
                <span>Full file system state</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Security Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Security Specifications</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Encryption', value: 'AES-256-GCM (authenticated encryption)' },
              { label: 'Key Derivation', value: 'scrypt (passphrase → 256-bit key) — brute-force resistant' },
              { label: 'Storage', value: 'Private GitHub Gists ONLY (never public)' },
              { label: 'Auth', value: 'GitHub CLI or Personal Access Token (gist scope only)' },
              { label: 'Data Size', value: '~70% compression before encryption (typical: 100KB raw → 30KB encrypted)' },
              { label: 'GitHub Limit', value: '~1MB per Gist → handles ~3MB of raw checkpoints' },
            ].map((spec, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[#F2613F] font-mono">{spec.label}:</span>
                <span className="text-[#a8a8a8]">{spec.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
