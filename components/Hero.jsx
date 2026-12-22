'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// The camera flies into the pages while the name parts to let it through.
export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const left = useTransform(scrollYProgress, [0, 0.8], ['0%', '-38%'])
  const right = useTransform(scrollYProgress, [0, 0.8], ['0%', '38%'])
  const fade = useTransform(scrollYProgress, [0.25, 0.7], [1, 0])
  const footFade = useTransform(scrollYProgress, [0, 0.22], [1, 0])
  const footShow = useTransform(footFade, (v) => (v < 0.02 ? 'hidden' : 'visible'))

  return (
    <section id="home" ref={ref} className="stage hero">
      <div className="stage__view hero__view">
        <h1>
          <motion.span style={{ x: left, opacity: fade }}>Ashok Kumar</motion.span>{' '}
          <motion.span style={{ x: right, opacity: fade }}>Kunchala</motion.span>
        </h1>
        <motion.div className="hero__foot" style={{ opacity: footFade, visibility: footShow }}>
          <p className="lead">
            I architect, lead and ship enterprise AI that runs in production. Head of Technology at Anvesa.
          </p>
          <div className="actions">
            <a href="#work" className="button">See what I built</a>
            <a href="#contact" className="button button--plain">Get in touch</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
