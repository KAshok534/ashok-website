'use client'

import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import Beat from './Beat'

const areas = [
  {
    name: 'Intelligence',
    title: 'Systems that reason',
    skills: ['Agentic and multi-agent systems', 'RAG architecture', 'Evaluation and grounding', 'Claude and Azure OpenAI', 'NLP and deep learning'],
    from: 0, to: 0.32, jump: 0.02,
  },
  {
    name: 'Infrastructure',
    title: 'Clouds that stay up',
    skills: ['Azure and Kubernetes', 'Cloud-native architecture', 'Cloud security', 'Bicep and Terraform', 'Cloud cost optimisation'],
    from: 0.36, to: 0.68, jump: 0.5,
  },
  {
    name: 'Engineering',
    title: 'Teams that ship',
    skills: ['.NET, C# and Python', 'Angular and React', 'SQL Server and Elasticsearch', 'Hiring and coaching', 'Budget, vendors and delivery'],
    from: 0.72, to: 1, jump: 0.9,
  },
]

export default function Expertise() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(v < 0.34 ? 0 : v < 0.7 ? 1 : 2))

  const jumpTo = (at) => {
    const box = ref.current.getBoundingClientRect()
    const run = box.height - window.innerHeight
    window.scrollTo({ top: box.top + window.scrollY + run * at, behavior: 'smooth' })
  }

  return (
    <section id="expertise" ref={ref} className="stage skills" aria-label="Expertise">
      <div className="stage__view">
        <div className="beats">
          {areas.map((area) => (
            <Beat key={area.name} progress={scrollYProgress} from={area.from} to={area.to}>
              <h2 className="title">{area.title}</h2>
              <ul className="skill__list">
                {area.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </Beat>
          ))}
          <div className="skills__tabs">
            {areas.map((area, i) => (
              <button
                key={area.name}
                type="button"
                aria-current={active === i ? 'true' : undefined}
                onClick={() => jumpTo(area.jump)}
              >
                {area.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
