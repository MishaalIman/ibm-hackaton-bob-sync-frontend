"use client"

import { motion } from 'framer-motion'
import { Lock, Github, Eye, Ban } from 'lucide-react'

export function SecuritySection() {
  return (
    <section id="security" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-4"
        >
          Privacy-first. <span className="text-[#F2613F]">By design.</span>
        </motion.h2>

        {/* Trust Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-12">
          {[
            {
              icon: Lock,
              title: 'End-to-End Encrypted',
              description: 'Your data is encrypted on your machine before it ever touches the internet. AES-256-GCM — the same standard used by governments and financial institutions.',
            },
            {
              icon: Github,
              title: 'Your Gist, Your Data',
              description: 'BobSync stores nothing on our servers because we have no servers. Your data lives only in your own private GitHub Gist. You own it completely.',
            },
            {
              icon: Eye,
              title: 'Fully Open Source',
              description: 'Every line of BobSync is auditable on GitHub. MIT license. No hidden code, no black boxes, no surprises.',
            },
            {
              icon: Ban,
              title: 'Zero Telemetry',
              description: 'No analytics. No usage tracking. No crash reports sent anywhere. BobSync is completely silent on the network — except when you explicitly push or pull.',
            },
          ].map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 hover-lift text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#F2613F]/10 flex items-center justify-center mx-auto mb-4">
                <pillar.icon className="w-7 h-7 text-[#F2613F]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{pillar.title}</h3>
              <p className="text-[#a8a8a8] text-sm leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Badge Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          {[
            '🔒 AES-256-GCM',
            '🔑 scrypt Key Derivation',
            '🐙 Private Gists Only',
            '🚫 No BobSync Servers',
            '👁️ MIT Open Source',
          ].map((badge, i) => (
            <span
              key={i}
              className="inline-flex items-center px-4 py-2 rounded-full bg-[#1a0f0c] border border-[#5a2d20] text-sm text-[#a8a8a8]"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
