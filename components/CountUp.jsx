'use client'

/*
 * CountUp — animates the numeric part of a stat ("13+", "03", "15+")
 * from 0 up to its value once it scrolls into view. Non-numeric
 * suffix (the "+") is preserved and unanimated. Leading zeros preserved
 * so "03" counts 00 → 03, not 0 → 3.
 */

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export default function CountUp({ value, duration = 1.6, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const reduceMotion = useReducedMotion()

  const match = String(value).match(/^(\d+)(.*)$/)
  const numStr = match ? match[1] : String(value)
  const suffix = match ? match[2] : ''
  const target = parseInt(numStr, 10) || 0
  const padLen = numStr.length

  const [display, setDisplay] = useState(
    reduceMotion ? numStr : '0'.padStart(padLen, '0')
  )

  useEffect(() => {
    if (!isInView || reduceMotion) return
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate(v) {
        setDisplay(String(Math.round(v)).padStart(padLen, '0'))
      },
    })
    return () => controls.stop()
  }, [isInView, reduceMotion, target, duration, delay, padLen])

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {display}
      {suffix}
    </span>
  )
}
