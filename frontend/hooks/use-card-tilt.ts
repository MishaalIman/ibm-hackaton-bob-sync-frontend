"use client"

import { useRef, useEffect } from 'react'

export function useCardTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const card = ref.current
    if (!card) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      card.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`
      card.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(124,58,237,${0.15 + Math.abs(x + y) * 0.2})`
    }

    const handleMouseLeave = () => {
      card.style.transform = ''
      card.style.boxShadow = ''
    }

    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return ref
}

// Made with Bob
