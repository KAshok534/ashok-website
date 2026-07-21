'use client'

/*
 * ScrollProgress — thin gold hairline at the very top of the viewport
 * that fills left-to-right as the reader moves through the page.
 * Purely additive signal, respects reduced motion via MotionConfig upstream.
 */

import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden
    />
  )
}
