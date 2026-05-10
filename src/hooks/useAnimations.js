import { useEffect, useRef, useState } from 'react'

/**
 * Hook: returns a ref and whether the element has entered the viewport.
 * Used for on-scroll reveal animations throughout the portfolio.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Once revealed, stop observing
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: options.threshold || 0.15,
        rootMargin: options.rootMargin || '0px 0px -60px 0px',
      }
    )

    const el = ref.current
    if (el) observer.observe(el)
    return () => { if (el) observer.unobserve(el) }
  }, [options.threshold, options.rootMargin])

  return [ref, isVisible]
}

/**
 * Hook: tracks mouse position for subtle parallax effects on hover cards.
 */
export function useMouseParallax() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,  // -1 to 1
        y: (e.clientY / window.innerHeight - 0.5) * 2, // -1 to 1
      })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return pos
}

/**
 * Hook: returns scroll progress (0 to 1) of the page.
 * Used for parallax background movement.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const scrolled = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      setProgress(max > 0 ? scrolled / max : 0)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return progress
}
