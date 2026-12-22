'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const jobs = [
  {
    year: '2014',
    company: 'Cognizant',
    role: 'Programmer Analyst, then Associate',
    body: 'Started as Batch Topper at the Cognizant Learning Academy. Worked on the American Express Global Decision Engine, leading mainframe-to-.NET migration work for the US, EMEA, APAC and other markets. Awarded for delivery quality.',
  },
  {
    year: '2017',
    company: 'Aureus Tech Systems',
    role: 'Senior Software Engineer, then Head of Technology',
    body: 'Joined as founding engineer on what became Anvesa and built the platform from scratch across the full stack. Grew into leading architecture, R&D, QA and production support, and took the platform through the acquisition by Happiest Minds.',
  },
  {
    year: '2024',
    company: 'Anvesa',
    role: 'Head of Technology',
    body: 'Anvesa became an independent company. I lead AI innovation and product strategy for 15+ enterprise clients, designing the retrieval, agentic AI and Azure systems that run in production every day.',
  },
]

// Vertical scroll drives the track sideways, over a river of pages.
export default function Timeline() {
  const ref = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.04, 0.94], [0, -distance])

  useEffect(() => {
    const measure = () =>
      setDistance(Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <section id="timeline" ref={ref} className="stage career">
      <div className="stage__view">
        <motion.div ref={track} className="career__track" style={{ x }}>
          <div className="career__intro">
            <h2 className="display">Thirteen years, one direction.</h2>
          </div>
          {jobs.map((job) => (
            <article key={job.year} className="job">
              <span className="job__year">{job.year}</span>
              <h3>{job.company}</h3>
              <p className="job__role">{job.role}</p>
              <p className="job__body">{job.body}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
