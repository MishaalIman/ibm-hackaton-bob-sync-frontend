"use client"

import { useEffect, useRef } from 'react'

export function useScrollAnimation<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold])

  return ref
}

export function useStaggeredScrollAnimation<T extends HTMLElement>(
  threshold = 0.15,
  staggerDelay = 80
) {
  const containerRef = useRef<T>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = Array.from(container.children) as HTMLElement[]
    
    children.forEach((child, i) => {
      child.style.setProperty('--i', String(i % 4))
      child.classList.add('animate-on-scroll')
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold }
    )

    children.forEach((child) => observer.observe(child))

    return () => {
      observer.disconnect()
    }
  }, [threshold, staggerDelay])

  return containerRef
}

// Made with Bob
