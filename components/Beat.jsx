'use client'

import { motion, useTransform } from 'framer-motion'

// One screen of copy inside a pinned stage, shown between two scroll points.
// Keep the ranges in step with the storyboard in lib/world/createWorld.js.
export default function Beat({ progress, from, to, children }) {
  const edge = 0.05
  const first = from <= 0
  const last = to >= 1
  const stops = [
    first ? -1 : from - edge,
    first ? -0.5 : from + edge,
    last ? 1.5 : to - edge,
    last ? 2 : to + edge,
  ]
  const opacity = useTransform(progress, stops, [first ? 1 : 0, 1, 1, last ? 1 : 0])
  const y = useTransform(progress, stops, [first ? 0 : 48, 0, 0, last ? 0 : -48])
  const visibility = useTransform(opacity, (v) => (v < 0.01 ? 'hidden' : 'visible'))

  return (
    <motion.div className="beat" style={{ opacity, y, visibility }}>
      {children}
    </motion.div>
  )
}
