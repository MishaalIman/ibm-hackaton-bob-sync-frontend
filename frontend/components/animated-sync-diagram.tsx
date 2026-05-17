"use client"

import { motion } from 'framer-motion'

export function AnimatedSyncDiagram() {
  return (
    <svg
      viewBox="0 0 800 300"
      className="w-full max-w-4xl mx-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gradient definitions */}
        <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>

        {/* Glow filter */}
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Path definitions for animation */}
        <path
          id="path-left"
          d="M 150 150 Q 250 100, 350 150"
          fill="none"
          stroke="none"
        />
        <path
          id="path-right"
          d="M 450 150 Q 550 100, 650 150"
          fill="none"
          stroke="none"
        />
      </defs>

      {/* Connecting paths with animated dashes */}
      <motion.path
        d="M 150 150 Q 250 100, 350 150"
        stroke="url(#purpleGradient)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="10 5"
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -100 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        opacity="0.6"
      />

      <motion.path
        d="M 450 150 Q 550 100, 650 150"
        stroke="url(#purpleGradient)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="10 5"
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -100 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        opacity="0.6"
      />

      {/* Left node - Device A (Laptop) */}
      <g filter="url(#glow)">
        <circle cx="150" cy="150" r="40" fill="#481E14" stroke="#F2613F" strokeWidth="2" />
        <text x="150" y="155" textAnchor="middle" fill="#F2613F" fontSize="32" fontWeight="bold">
          💻
        </text>
      </g>
      <text x="150" y="210" textAnchor="middle" fill="#a8a8a8" fontSize="14" fontWeight="600">
        Device A
      </text>

      {/* Center node - GitHub Gist (pulsing) */}
      <motion.g
        filter="url(#glow)"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="400" cy="150" r="50" fill="#481E14" stroke="url(#purpleGradient)" strokeWidth="3" />
        <text x="400" y="160" textAnchor="middle" fill="url(#purpleGradient)" fontSize="40" fontWeight="bold">
          🔒
        </text>
      </motion.g>
      <text x="400" y="220" textAnchor="middle" fill="url(#purpleGradient)" fontSize="14" fontWeight="600">
        Encrypted Gist
      </text>
      <text x="400" y="238" textAnchor="middle" fill="#5a2d20" fontSize="12">
        Private · AES-256
      </text>

      {/* Right node - Device B (Desktop) */}
      <g filter="url(#glow)">
        <circle cx="650" cy="150" r="40" fill="#481E14" stroke="#F2613F" strokeWidth="2" />
        <text x="650" y="155" textAnchor="middle" fill="#F2613F" fontSize="32" fontWeight="bold">
          🖥️
        </text>
      </g>
      <text x="650" y="210" textAnchor="middle" fill="#a8a8a8" fontSize="14" fontWeight="600">
        Device B
      </text>

      {/* Animated data packets on left path */}
      <circle r="4" fill="#7C3AED">
        <animateMotion dur="2s" repeatCount="indefinite" begin="0s">
          <mpath href="#path-left" />
        </animateMotion>
      </circle>
      <circle r="4" fill="#2563EB">
        <animateMotion dur="2s" repeatCount="indefinite" begin="0.7s">
          <mpath href="#path-left" />
        </animateMotion>
      </circle>
      <circle r="4" fill="#06B6D4">
        <animateMotion dur="2s" repeatCount="indefinite" begin="1.4s">
          <mpath href="#path-left" />
        </animateMotion>
      </circle>

      {/* Animated data packets on right path */}
      <circle r="4" fill="#7C3AED">
        <animateMotion dur="2s" repeatCount="indefinite" begin="0.3s">
          <mpath href="#path-right" />
        </animateMotion>
      </circle>
      <circle r="4" fill="#2563EB">
        <animateMotion dur="2s" repeatCount="indefinite" begin="1s">
          <mpath href="#path-right" />
        </animateMotion>
      </circle>
      <circle r="4" fill="#06B6D4">
        <animateMotion dur="2s" repeatCount="indefinite" begin="1.7s">
          <mpath href="#path-right" />
        </animateMotion>
      </circle>
    </svg>
  )
}

// Made with Bob
