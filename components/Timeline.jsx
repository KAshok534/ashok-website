'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// 2017 onwards is one product. Only the company name around it changed.
const jobs = [
  {
    year: '2014',
    title: 'American Express risk systems',
    role: 'Programmer Analyst, then Associate, at Cognizant',
    body: 'Finished first in an academy batch of about 1,000. Worked on the Global Decision Engine, a risk platform used across the US, EMEA and APAC, and carried my part of its move from mainframe to .NET single-handedly.',
  },
  {
    year: '2017',
    title: 'Founding engineer on Anvesa',
    role: 'Senior Software Engineer at Aureus Tech Systems',
    body: 'Went from a blank page through beta to the first paying customers. Built core modules across .NET, Angular, SQL Server and Azure, and started the machine learning research.',
  },
  {
    year: '2019',
    title: 'Two halves, one product',
    role: 'Technical Lead at Aureus Tech Systems',
    body: 'Brought document processing and document review together into a single product on Azure. Set the coding standards, code reviews and delivery pipelines, and guided R&D in search and deep learning.',
  },
  {
    year: '2020',
    title: 'One team, 15+ clients',
    role: 'Manager, Product Engineering, at Aureus Tech Systems',
    body: 'Hired, coached and led engineering, QA, design, data science and support as one team. Scaled the platform to 15+ enterprise clients, cut its Azure bill by over 80%, and led it through the acquisition by Happiest Minds.',
  },
  {
    year: '2024',
    title: 'Anvesa, a company of its own',
    role: 'Head of Technology',
    body: 'I own technology end to end, from architecture and R&D to budget and vendors, and shape strategy at board level. Led the move from classic machine learning to retrieval and AI agents in live enterprise use.',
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
              <h3>{job.title}</h3>
              <p className="job__role">{job.role}</p>
              <p className="job__body">{job.body}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
