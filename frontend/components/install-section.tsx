"use client"

import { motion } from 'framer-motion'
import { AlertTriangle, Check, ArrowRight } from 'lucide-react'
import { TerminalOutput, CopyButton } from './terminal'

export function InstallSection() {
  return (
    <section id="install" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F2613F]/10 text-[#F2613F] border border-[#F2613F]/30">
            Get Started
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-12"
        >
          Up and running in <span className="text-[#F2613F]">3 steps</span>.
        </motion.h2>

        {/* Prerequisites Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-6 mb-12 border-[#F2613F]/50"
        >
          <h3 className="text-lg font-semibold text-[#F2613F] mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Before You Begin
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'IBM Bob Shell installed on your machine',
              'A GitHub account (it\'s free — you probably already have one)',
              'GitHub CLI (gh) installed OR a GitHub Personal Access Token (gist scope)',
              'Your project must have a git remote set up',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-[#a8a8a8]">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Steps */}
        <div className="space-y-12">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#F2613F] text-white flex items-center justify-center font-bold">
                1
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white">One-Time Installation</h3>
                <p className="text-[#a8a8a8] text-sm">30 seconds</p>
              </div>
            </div>

            <TerminalOutput
              command="npx bobsync@latest install"
              output={
                <div className="space-y-2">
                  <p className="text-[#a8a8a8]">Setting up BobSync...</p>
                </div>
              }
            />

            <details className="mt-4 glass-card">
              <summary className="px-4 py-3 cursor-pointer text-[#F2613F] hover:text-white transition-colors font-medium">
                What this does →
              </summary>
              <div className="px-4 pb-4 text-[#a8a8a8] text-sm space-y-2">
                <p>1. Prompts you to create an encryption passphrase (use the SAME passphrase on all your devices)</p>
                <p>2. Configures GitHub authentication via gh CLI or your Personal Access Token</p>
                <p>3. Enables Bob checkpointing if not already active in your Bob settings</p>
                <p>4. Wires BobSync into Bob&apos;s MCP configuration automatically</p>
              </div>
            </details>

            <div className="mt-4 flex items-start gap-2 p-4 glass-card border-[#F2613F]/50">
              <AlertTriangle className="w-5 h-5 text-[#F2613F] flex-shrink-0" />
              <p className="text-[#a8a8a8] text-sm">
                <span className="text-[#F2613F] font-medium">Important:</span> Remember your passphrase — there is no recovery. Store it in a password manager.
              </p>
            </div>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#F2613F] text-white flex items-center justify-center font-bold">
                2
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white">Verify Everything Works</h3>
                <p className="text-[#a8a8a8] text-sm">Run the health check</p>
              </div>
            </div>

            <TerminalOutput
              command="npx bobsync@latest doctor"
              output={
                <div className="space-y-1">
                  <p className="text-white">🔍 BobSync doctor</p>
                  <div className="pl-4 space-y-0.5">
                    <p className="text-green-500">✓ Bob installed (~/.bob)</p>
                    <p className="text-green-500">✓ MCP config (~/.bob/mcp.json)</p>
                    <p className="text-green-500">✓ BobSync registered</p>
                    <p className="text-green-500">✓ Server path (~/.bob/tools/bobsync/dist/server.js)</p>
                    <p className="text-green-500">✓ GitHub auth (gh)</p>
                    <p className="text-green-500">✓ Passphrase (24 chars)</p>
                  </div>
                  <p className="mt-2 text-white">All systems ready! 🎉</p>
                </div>
              }
            />
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#F2613F] text-white flex items-center justify-center font-bold">
                3
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white">Daily Usage</h3>
                <p className="text-[#a8a8a8] text-sm">The 2-command workflow</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-[#a8a8a8] mb-2">On Device A (after working with Bob):</p>
                <TerminalOutput
                  command="npx bobsync@latest push"
                  output={
                    <div className="space-y-1">
                      <p className="text-green-500">✓ BobSync push complete</p>
                      <div className="pl-4 text-xs">
                        <p><span className="text-[#5a2d20]">Project:</span> github.com/you/yourproject</p>
                        <p><span className="text-[#5a2d20]">Checkpoints:</span> 12 files · 47 KB → 18 KB</p>
                        <p><span className="text-[#5a2d20]">Gist:</span> https://gist.github.com/abc123</p>
                      </div>
                    </div>
                  }
                />
              </div>

              <div>
                <p className="text-sm text-[#a8a8a8] mb-2">On Device B (before starting work):</p>
                <TerminalOutput
                  command="npx bobsync@latest pull"
                  output={
                    <div className="space-y-1">
                      <p className="text-green-500">✓ BobSync pull complete</p>
                      <div className="pl-4 text-xs">
                        <p><span className="text-[#5a2d20]">Project:</span> github.com/you/yourproject</p>
                        <p><span className="text-[#5a2d20]">Checkpoints:</span> 12 files restored</p>
                        <p className="text-green-400">Run /restore in Bob to resume.</p>
                      </div>
                    </div>
                  }
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4 text-center">
              <div className="text-[#a8a8a8]">Device A</div>
              <div className="flex items-center gap-2 px-4 py-2 glass-card">
                <ArrowRight className="w-5 h-5 text-[#F2613F]" />
                <span className="text-xs text-[#a8a8a8]">Encrypted sync via GitHub Gist</span>
                <ArrowRight className="w-5 h-5 text-[#F2613F]" />
              </div>
              <div className="text-[#a8a8a8]">Device B</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
