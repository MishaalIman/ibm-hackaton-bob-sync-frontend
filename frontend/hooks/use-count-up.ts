"use client"

import { useEffect, useRef, useState } from 'react'

export function useCountUp(
  target: number,
  duration = 1200,
  suffix = ''
) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.5 }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const start = performance.now()
    let animationFrameId: number

    const update = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      setCount(Math.floor(ease * target))

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(update)
      }
    }

    animationFrameId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [isVisible, target, duration])

  return { ref, count: count + suffix }
}

// Made with Bob
