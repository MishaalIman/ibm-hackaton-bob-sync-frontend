"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Is BobSync officially made by IBM?',
    answer: 'No. BobSync is a community-built open-source tool created during the IBM Bob Hackathon on lablab.ai. It works alongside IBM Bob Shell but is not affiliated with or endorsed by IBM.',
  },
  {
    question: 'Is my data safe? Can anyone read it?',
    answer: 'Your checkpoint data is encrypted with AES-256-GCM using your own passphrase before it ever leaves your device. GitHub stores only encrypted ciphertext — completely unreadable without your passphrase.',
  },
  {
    question: 'What if I forget my passphrase?',
    answer: "Unfortunately there is no recovery — this is by design (it's what makes the encryption strong). Choose a memorable passphrase and store it in a password manager like 1Password or Bitwarden.",
  },
  {
    question: 'Does this work with multiple projects?',
    answer: 'Yes. Each project is identified by its unique git remote URL, so you can sync multiple projects completely independently.',
  },
  {
    question: "What's the data size limit?",
    answer: 'GitHub Gists have a ~1MB soft limit per file. BobSync compresses checkpoints ~70%, so you can sync approximately 3MB of raw Bob checkpoints. Typical usage is 100–200KB raw.',
  },
  {
    question: 'Do I need to pay for anything?',
    answer: 'No. BobSync is free and open source (MIT). GitHub Gists are free with unlimited private gists. It will never cost you anything.',
  },
  {
    question: 'Can my team share a Bob session?',
    answer: 'Team sharing is planned for Phase 2. Currently BobSync is designed for individual use across your own devices.',
  },
  {
    question: 'Do I need to be online to use BobSync?',
    answer: "You need internet for push and pull operations. You can work offline with Bob normally and sync whenever you're connected.",
  },
  {
    question: 'Can I see my synced data on GitHub?',
    answer: 'Yes — visit gist.github.com and look for private gists. The filename will start with "bobsync:". The content will appear as encrypted gibberish, which is exactly right.',
  },
  {
    question: 'What does BobSync sync, exactly?',
    answer: "It syncs Bob's checkpoint files — JSON files containing conversation history, tool calls, project context, and decisions Bob made. It does NOT sync the full shadow git repository (planned for Phase 2).",
  },
]

function FAQItem({ question, answer }: typeof faqs[0]) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-[#5a2d20]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className="font-medium text-white group-hover:text-[#F2613F] transition-colors pr-4">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#a8a8a8] flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-[#a8a8a8] leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-[#0C0C0C]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white mb-12"
        >
          Frequently Asked Questions
        </motion.h2>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
