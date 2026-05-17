"use client"

import { motion } from 'framer-motion'
import { X, Brain, RefreshCw, Users } from 'lucide-react'

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/30">
            The Problem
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
          You switch devices. Bob forgets{' '}
          <span className="text-red-400">everything</span>.
        </motion.h2>

        {/* Scenario Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {/* Monday at the office */}
          <div className="glass-card p-6 hover-lift">
            <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Monday at the office
            </h3>
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red" />
                <div className="terminal-dot yellow" />
                <div className="terminal-dot green" />
                <span className="ml-4 text-xs text-[#a8a8a8] font-mono">bob-shell</span>
              </div>
              <div className="p-4 font-mono text-xs space-y-3">
                <div className="space-y-2">
                  <div className="text-[#F2613F]">You: &quot;Bob, help me build an authentication system&quot;</div>
                  <div className="text-[#a8a8a8] italic">[two hours of productive conversation]</div>
                </div>
                <div className="space-y-1 text-green-400">
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Understands your project architecture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Knows your coding style and patterns</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Remembers every decision you made</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monday evening */}
          <div className="glass-card p-6 hover-lift border-red-500/30">
            <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              Monday evening, switching to desktop
            </h3>
            <div className="terminal border-red-500/30">
              <div className="terminal-header">
                <div className="terminal-dot red" />
                <div className="terminal-dot yellow" />
                <div className="terminal-dot green" />
                <span className="ml-4 text-xs text-[#a8a8a8] font-mono">bob-shell</span>
              </div>
              <div className="p-4 font-mono text-xs space-y-3">
                <div className="space-y-2">
                  <div className="text-[#F2613F]">You: &quot;Bob, let&apos;s continue where we left off&quot;</div>
                  <div className="text-red-400">Bob: &quot;I don&apos;t have any context about your project...&quot;</div>
                </div>
                <div className="space-y-1 text-red-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    <span>All context lost — hours of work, gone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    <span>Must re-explain everything from scratch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    <span>Wasted time, frustration, broken momentum</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pain Point Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Brain,
              title: 'Lost Context',
              description: 'IBM Bob builds rich understanding of your entire codebase. Every device switch wipes it clean.',
            },
            {
              icon: RefreshCw,
              title: 'No Native Sync',
              description: "IBM Bob has no built-in session portability. Your work laptop's session is stranded there.",
            },
            {
              icon: Users,
              title: 'Team Friction',
              description: "Can't hand a Bob session to a teammate. They rebuild context from zero.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass-card p-6 hover-lift"
            >
              <item.icon className="w-10 h-10 text-[#F2613F] mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-[#a8a8a8] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
