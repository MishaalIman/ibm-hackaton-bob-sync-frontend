"use client"

import { useState, useEffect } from 'react'
import { Menu, X, RefreshCw, Check, Copy } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const copyCommand = async () => {
    await navigator.clipboard.writeText('npx bobsync@latest install')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const navLinks = [
    { href: '#problem', label: 'How It Works' },
    { href: '#install', label: 'Install' },
    { href: '#commands', label: 'Commands' },
    { href: '#faq', label: 'FAQ' },
    { href: 'https://github.com/mustafazuberi/ibm-hackaton-bob-sync', label: 'GitHub ↗', external: true },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0C0C0C]/85 backdrop-blur-xl border-b border-[#5a2d20]/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <RefreshCw className="w-5 h-5 text-[#F2613F] sync-pulse" />
            <span className="font-mono font-bold text-lg text-white">BobSync</span>
          </a>

          {/* Center Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-sm text-[#a8a8a8] hover:text-[#F2613F] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F2613F] transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right CTA + Hackathon Badge */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-xs font-medium px-2 py-1 rounded-full border border-[#F2613F]/50 text-[#F2613F] bg-[#F2613F]/10">
              🏆 IBM Bob Hackathon
            </span>
            <button
              onClick={copyCommand}
              className="flex items-center gap-2 px-3 py-1.5 font-mono text-xs bg-[#1a0f0c] border border-[#F2613F] text-[#F2613F] rounded-full hover:bg-[#F2613F]/10 transition-colors"
            >
              <span>$ npx bobsync@latest install</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-green-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0C0C0C]/95 backdrop-blur-xl border-b border-[#5a2d20]/50"
          >
            <div className="px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-[#a8a8a8] hover:text-[#F2613F] transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={copyCommand}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 font-mono text-xs bg-[#1a0f0c] border border-[#F2613F] text-[#F2613F] rounded-lg"
              >
                <span>$ npx bobsync@latest install</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-green-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
