'use client'

/*
 * MagneticButton — wraps a button/link and lets it drift a few pixels
 * toward the cursor on hover, spring back on leave. Subtle, desktop-only
 * (pointer move deltas are ~0 on touch, so it's harmless there too).
 */

import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticButton({ children, style, pull = 0.25, ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * pull)
    y.set((e.clientY - rect.top - rect.height / 2) * pull)
  }
  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ display: 'inline-block', x: springX, y: springY, ...style }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
