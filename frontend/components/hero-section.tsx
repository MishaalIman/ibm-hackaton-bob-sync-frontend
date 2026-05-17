"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, ArrowRight, Check, Copy } from 'lucide-react'
import { TerminalWindow, TypewriterText, CopyButton } from './terminal'

export function HeroSection() {
  const [leftComplete, setLeftComplete] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyCommand = async () => {
    await navigator.clipboard.writeText('npx bobsync@latest install')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="min-h-screen gradient-mesh relative overflow-hidden pt-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F2613F]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#9B3922]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Hackathon Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F2613F]/50 bg-[#F2613F]/10 text-[#F2613F] text-sm font-medium">
            🏆 IBM BOB AI HACKATHON PROJECT
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-white leading-tight mb-6"
        >
          Never lose your{' '}
          <span className="relative inline-block">
            <span className="text-[#F2613F]">IBM Bob context</span>
            <span className="absolute -bottom-1 left-0 right-0 h-1 bg-[#F2613F]/30 rounded-full" />
          </span>
          <br />
          again.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-[#a8a8a8] text-center max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          BobSync encrypts your Bob Shell checkpoints with AES-256 and syncs them to your private GitHub Gist — so your AI assistant remembers everything, on every device.
        </motion.p>

        {/* Terminal Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 mb-12"
        >
          {/* Left Terminal */}
          <div className="w-full max-w-md">
            <TerminalWindow title="💻 Laptop / Device A">
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex items-start">
                  <span className="text-[#F2613F] mr-2">&gt;</span>
                  <TypewriterText 
                    text="npx bobsync@latest push" 
                    className="text-white"
                    onComplete={() => setLeftComplete(true)}
                  />
                </div>
                <AnimatePresence>
                  {leftComplete && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-1 text-[#a8a8a8]"
                    >
                      <div className="flex items-center gap-2 text-green-500">
                        <Check className="w-4 h-4" />
                        <span>BobSync push complete</span>
                      </div>
                      <div className="pl-6 space-y-0.5">
                        <div><span className="text-[#5a2d20]">Project:</span> github.com/you/yourproject</div>
                        <div><span className="text-[#5a2d20]">Checkpoints:</span> 12 files · 47 KB → 18 KB encrypted</div>
                        <div><span className="text-[#5a2d20]">Gist:</span> https://gist.github.com/abc123xyz</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TerminalWindow>
          </div>

          {/* Sync Icon */}
          <div className="flex-shrink-0 hidden lg:flex items-center justify-center">
            <div className="relative">
              <RefreshCw className="w-12 h-12 text-[#F2613F] sync-rotate" />
              <div className="absolute inset-0 bg-[#F2613F]/20 rounded-full blur-xl" />
            </div>
          </div>

          {/* Mobile Sync Arrow */}
          <div className="lg:hidden flex items-center justify-center py-2">
            <ArrowRight className="w-8 h-8 text-[#F2613F] rotate-90" />
          </div>

          {/* Right Terminal */}
          <div className="w-full max-w-md">
            <TerminalWindow title="🏠 Desktop / Device B">
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex items-start">
                  <span className="text-[#F2613F] mr-2">&gt;</span>
                  <TypewriterText 
                    text="npx bobsync@latest pull" 
                    delay={2500}
                    className="text-white"
                  />
                </div>
                <AnimatePresence>
                  {leftComplete && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 3 }}
                      className="space-y-1 text-[#a8a8a8]"
                    >
                      <div className="flex items-center gap-2 text-green-500">
                        <Check className="w-4 h-4" />
                        <span>BobSync pull complete</span>
                      </div>
                      <div className="pl-6 space-y-0.5">
                        <div><span className="text-[#5a2d20]">Checkpoints:</span> 12 files restored</div>
                        <div className="text-green-400">Bob remembers everything. Resume with /restore</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TerminalWindow>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#install"
            className="px-8 py-3 bg-[#F2613F] text-white font-semibold rounded-lg hover:bg-[#9B3922] transition-colors"
          >
            Get Started in 30 Seconds
          </a>
          <a
            href="https://github.com/mustafazuberi/ibm-hackaton-bob-sync"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[#F2613F] text-[#F2613F] font-semibold rounded-lg hover:bg-[#F2613F]/10 transition-colors"
          >
            View on GitHub ↗
          </a>
        </motion.div>

        {/* Trust Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-6"
        >
          {[
            { icon: '🔒', text: 'AES-256-GCM Encrypted' },
            { icon: '🐙', text: 'Your GitHub Gist' },
            { icon: '⚡', text: '~2s Sync' },
            { icon: '🆓', text: 'Free Forever' },
            { icon: '📦', text: 'Open Source MIT' },
          ].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a0f0c] border border-[#5a2d20] text-xs md:text-sm text-[#a8a8a8]"
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
