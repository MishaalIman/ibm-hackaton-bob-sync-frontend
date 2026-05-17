"use client"

import { RefreshCw } from 'lucide-react'

export function Footer() {
  return (
    <footer className="py-12 bg-[#0C0C0C] border-t border-[#5a2d20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Left: Logo & tagline */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <RefreshCw className="w-5 h-5 text-[#F2613F]" />
              <span className="font-mono font-bold text-lg text-white">BobSync</span>
            </a>
            <p className="text-[#a8a8a8] text-sm mb-2">
              Sync your IBM Bob sessions. Keep your momentum.
            </p>
            <p className="text-[#5a2d20] text-sm">MIT License</p>
          </div>

          {/* Center: Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/mustafazuberi/ibm-hackaton-bob-sync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a8a8a8] hover:text-[#F2613F] transition-colors text-sm"
                >
                  GitHub Repository ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/bobsync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a8a8a8] hover:text-[#F2613F] transition-colors text-sm"
                >
                  npm Package ↗
                </a>
              </li>
              <li>
                <a
                  href="#install"
                  className="text-[#a8a8a8] hover:text-[#F2613F] transition-colors text-sm"
                >
                  Quick Start Guide
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mustafazuberi/ibm-hackaton-bob-sync/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a8a8a8] hover:text-[#F2613F] transition-colors text-sm"
                >
                  Report Issues ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Built For */}
          <div>
            <h4 className="font-semibold text-white mb-4">Built For</h4>
            <div className="space-y-3">
              <a
                href="https://lablab.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F2613F]/10 border border-[#F2613F]/30 hover:bg-[#F2613F]/20 transition-colors"
              >
                <span className="text-[#F2613F] font-medium text-sm">🏆 IBM Bob Hackathon</span>
              </a>
              <p className="text-[#a8a8a8] text-sm">on lablab.ai</p>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 border-t border-[#5a2d20] text-center">
          <p className="text-[#5a2d20] text-sm">
            Built with ❤️ for the IBM Bob AI Hackathon on lablab.ai · MIT License · 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
