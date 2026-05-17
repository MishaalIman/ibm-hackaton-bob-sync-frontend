"use client"

import { motion } from 'framer-motion'
import { Home, Monitor, Users } from 'lucide-react'

export function UseCasesSection() {
  return (
    <section id="use-cases" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-4"
        >
          Built for how developers actually work
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-[#a8a8a8] mb-12"
        >
          Real scenarios, solved with 2 commands.
        </motion.p>

        {/* Use Case Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Work Anywhere */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F2613F]/10 flex items-center justify-center">
                <Home className="w-5 h-5 text-[#F2613F]" />
              </div>
              <h3 className="text-xl font-semibold text-white">Work Anywhere</h3>
            </div>
            <div className="space-y-4">
              <div className="relative pl-6 border-l-2 border-[#5a2d20]">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#F2613F]" />
                <p className="text-sm text-[#a8a8a8] mb-1">Morning: Coffee shop with laptop</p>
                <p className="text-sm text-white">Work deeply with Bob on feature implementation</p>
                <code className="text-xs text-[#F2613F] font-mono mt-2 block">$ npx bobsync push</code>
              </div>
              <div className="relative pl-6 border-l-2 border-[#5a2d20]">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500" />
                <p className="text-sm text-[#a8a8a8] mb-1">Afternoon: Home office desktop</p>
                <code className="text-xs text-[#F2613F] font-mono block">$ npx bobsync pull</code>
                <p className="text-sm text-green-400 mt-2">Bob remembers the entire morning session</p>
              </div>
            </div>
          </motion.div>

          {/* Seamless Device Switching */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F2613F]/10 flex items-center justify-center">
                <Monitor className="w-5 h-5 text-[#F2613F]" />
              </div>
              <h3 className="text-xl font-semibold text-white">Seamless Device Switching</h3>
            </div>
            <div className="space-y-3">
              {[
                { device: 'Laptop', note: 'morning commute + meetings' },
                { device: 'Desktop', note: 'focused deep work at desk' },
                { device: 'Workstation', note: 'testing + deployment' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#481E14] flex items-center justify-center text-[#F2613F] text-sm font-mono">
                    💻
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{item.device}</p>
                    <p className="text-[#a8a8a8] text-xs">{item.note}</p>
                  </div>
                  {i < 2 && (
                    <div className="ml-auto text-[#F2613F] text-xs font-mono">↕ sync</div>
                  )}
                </div>
              ))}
              <p className="text-green-400 text-sm mt-4 pt-4 border-t border-[#5a2d20]">
                All devices, one synchronized context.
              </p>
            </div>
          </motion.div>

          {/* Team Handoff */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card p-6 hover-lift relative overflow-hidden"
          >
            <span className="absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium bg-[#F2613F]/10 text-[#F2613F] border border-[#F2613F]/30">
              Phase 2 Roadmap
            </span>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F2613F]/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#F2613F]" />
              </div>
              <h3 className="text-xl font-semibold text-white">Team Handoff</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-[#F2613F]">1.</span>
                <p className="text-[#a8a8a8]">Senior Dev builds rich Bob context on a codebase</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#F2613F]">2.</span>
                <p className="text-[#a8a8a8]">Shares Gist ID with teammate</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#F2613F]">3.</span>
                <p className="text-[#a8a8a8]">Junior Dev pulls the context</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#F2613F]">4.</span>
                <p className="text-green-400">Bob instantly understands the project for them too</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
