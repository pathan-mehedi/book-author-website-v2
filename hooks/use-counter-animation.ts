"use client"

import { useState, useEffect, useRef } from "react"

interface UseCounterAnimationProps {
  end: number
  duration?: number
  startOnView?: boolean
  decimals?: number
}

export function useCounterAnimation({
  end,
  duration = 2000,
  startOnView = true,
  decimals = 0,
}: UseCounterAnimationProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!startOnView) {
      // Start animation immediately
      animateCounter()
      return
    }

    // Set up intersection observer for scroll-triggered animation
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateCounter()
        }
      },
      { threshold: 0.3 },
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible, startOnView])

  const animateCounter = () => {
    const startTime = Date.now()
    const startValue = 0

    const updateCounter = () => {
      const currentTime = Date.now()
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = startValue + (end - startValue) * easeOutQuart

      setCount(currentValue)

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(updateCounter)
  }

  const formatNumber = (num: number) => {
    if (decimals > 0) {
      return num.toFixed(decimals)
    }

    // Handle special formatting for large numbers
    if (end >= 1000000) {
      return (num / 1000000).toFixed(1) + "M"
    } else if (end >= 1000) {
      return (num / 1000).toFixed(1) + "K"
    }

    return Math.floor(num).toString()
  }

  return {
    count: formatNumber(count),
    elementRef,
  }
}
