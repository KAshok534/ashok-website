'use client'

/*
 * MotionProvider — global Framer Motion config. reducedMotion="user"
 * makes every motion.* animation in the app respect the OS-level
 * prefers-reduced-motion setting automatically, without each component
 * having to check useReducedMotion() itself.
 */

import { MotionConfig } from 'framer-motion'

export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
