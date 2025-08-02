"use client"

import { useCounterAnimation } from "@/hooks/use-counter-animation"

interface AnimatedCounterProps {
  end: number
  duration?: number
  startOnView?: boolean
  decimals?: number
  suffix?: string
  className?: string
}

export function AnimatedCounter({
  end,
  duration = 2500,
  startOnView = true,
  decimals = 0,
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const { count, elementRef } = useCounterAnimation({
    end,
    duration,
    startOnView,
    decimals,
  })

  return (
    <div ref={elementRef} className={className}>
      <span className="tabular-nums">
        {count}
        {suffix}
      </span>
    </div>
  )
}
