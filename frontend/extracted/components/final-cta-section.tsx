"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'

export function FinalCTASection() {
  const [copied, setCopied] = useState(false)

  const allCommands = `# Step 1: Install
$ npx bobsync@latest install

# Step 2: Verify
$ npx bobsync@latest doctor

# Step 3: Push after working with Bob
$ npx bobsync@latest push

# Step 4: Pull on your other device
$ npx bobsync@latest pull`

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(allCommands)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-[#1a0f0c] to-[#0C0C0C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
        >
          Ready to sync your Bob Shell?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[#a8a8a8] text-lg mb-12"
        >
          Install in 30 seconds. Free forever. Your context, everywhere.
        </motion.p>

        {/* Large Terminal Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="terminal mb-12 text-left"
        >
          <div className="terminal-header justify-between">
            <div className="flex items-center gap-2">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
            </div>
            <button
              onClick={handleCopyAll}
              className="flex items-center gap-1 px-2 py-1 text-xs rounded bg-[#481E14] hover:bg-[#5a2d20] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-green-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#a8a8a8]" />
                  <span className="text-[#a8a8a8]">Copy All</span>
                </>
              )}
            </button>
          </div>
          <div className="p-4 md:p-6 font-mono text-sm space-y-4">
            <div>
              <p className="text-[#5a2d20]"># Step 1: Install</p>
              <p><span className="text-[#F2613F]">$</span> npx bobsync@latest install</p>
            </div>
            <div>
              <p className="text-[#5a2d20]"># Step 2: Verify</p>
              <p><span className="text-[#F2613F]">$</span> npx bobsync@latest doctor</p>
            </div>
            <div>
              <p className="text-[#5a2d20]"># Step 3: Push after working with Bob</p>
              <p><span className="text-[#F2613F]">$</span> npx bobsync@latest push</p>
            </div>
            <div>
              <p className="text-[#5a2d20]"># Step 4: Pull on your other device</p>
              <p><span className="text-[#F2613F]">$</span> npx bobsync@latest pull</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#install"
            className="px-8 py-3 bg-[#F2613F] text-white font-semibold rounded-lg hover:bg-[#9B3922] transition-colors"
          >
            Install BobSync Now
          </a>
          <a
            href="https://github.com/mustafazuberi/ibm-hackaton-bob-sync"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[#5a2d20] text-[#a8a8a8] font-semibold rounded-lg hover:border-[#F2613F] hover:text-[#F2613F] transition-colors"
          >
            Read Docs on GitHub
          </a>
          <a
            href="https://github.com/mustafazuberi/ibm-hackaton-bob-sync/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 text-[#a8a8a8] font-semibold hover:text-[#F2613F] transition-colors"
          >
            Report an Issue ↗
          </a>
        </motion.div>
      </div>
    </section>
  )
}
