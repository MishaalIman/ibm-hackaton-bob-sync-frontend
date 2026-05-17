"use client"

import { motion } from 'framer-motion'
import { Shield, Zap, Clock, RefreshCw, Eye, DollarSign } from 'lucide-react'

export function SolutionSection() {
  return (
    <section id="solution" className="py-24 bg-[#1a0f0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-green-500/10 text-green-400 border border-green-500/30">
            The Solution
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-16"
        >
          Encrypted cloud sync in{' '}
          <span className="text-[#F2613F]">2 commands</span>.
        </motion.h2>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 overflow-x-auto"
        >
          <div className="glass-card p-6 md:p-8 min-w-max md:min-w-0">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
              {[
                { label: 'Bob Checkpoints', sub: '~/.bob/tmp/.../checkpoints/' },
                { label: 'Compress', sub: '70% smaller', highlight: true },
                { label: 'Encrypt', sub: 'AES-256-GCM', highlight: true },
                { label: 'Private Gist', sub: 'your Gist, not ours' },
                { label: 'Restore', sub: '/restore in Bob' },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="text-center">
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center border-2 ${
                        step.highlight
                          ? 'border-[#F2613F] bg-[#F2613F]/10 text-[#F2613F]'
                          : 'border-[#5a2d20] bg-[#481E14] text-white'
                      }`}
                    >
                      <span className="text-xl md:text-2xl font-bold">{i + 1}</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-white">{step.label}</p>
                    <p className="text-xs text-[#a8a8a8]">{step.sub}</p>
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block text-[#F2613F] text-2xl">→</div>
                  )}
                  {i < 4 && (
                    <div className="md:hidden text-[#F2613F] text-2xl rotate-90">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Shield,
              title: 'Military-Grade Encryption',
              description: 'AES-256-GCM with scrypt key derivation. Your passphrase never leaves your machine — ever. GitHub stores only unreadable ciphertext.',
            },
            {
              icon: DollarSign,
              title: 'Zero Cost, Forever',
              description: "Uses GitHub's unlimited free private Gists. No subscriptions, no credit cards, no trials. It will never cost you anything.",
            },
            {
              icon: Zap,
              title: '~2 Second Sync',
              description: 'Compressed ~70% before upload. Push: ~2s. Pull: ~2s. Works on any connection.',
            },
            {
              icon: Clock,
              title: '30-Second Setup',
              description: 'One install command. Auto-detects your project via git remote. Wires into Bob automatically.',
            },
            {
              icon: RefreshCw,
              title: 'Cross-Platform',
              description: 'macOS ✓  Linux ✓  Windows ✓ — Any machine with Node.js and IBM Bob.',
            },
            {
              icon: Eye,
              title: 'Privacy First',
              description: 'Private Gists only. No telemetry. No analytics. No data collection. Fully open source — audit every line.',
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass-card p-6 hover-lift"
            >
              <feature.icon className="w-10 h-10 text-[#F2613F] mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-[#a8a8a8] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
