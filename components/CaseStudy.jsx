'use client'

import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import Beat from './Beat'

export default function CaseStudy() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="work">
      <div ref={ref} className="stage work__stage">
        <div className="stage__view">
          <div className="beats">
            <Beat progress={scrollYProgress} from={0} to={0.24}>
              <h2 className="title">A legal case can hide in millions of documents.</h2>
              <p className="lead">Finding the few that matter is called eDiscovery.</p>
            </Beat>
            <Beat progress={scrollYProgress} from={0.3} to={0.6}>
              <h3 className="title">
                Anvesa reads them all and <span className="marked">marks what matters.</span>
              </h3>
              <p className="lead">I built it from zero, and I lead the team that runs it.</p>
            </Beat>
            <Beat progress={scrollYProgress} from={0.72} to={1}>
              <h3 className="title">Then the evidence connects.</h3>
              <p className="lead">
                Retrieval and AI agents turn a pile of files into something a legal team can question.
              </p>
            </Beat>
          </div>
        </div>
      </div>

      <div id="work-detail" className="section work__detail">
        <div className="wrap">
          <div className="work__card">
            <p className="lead">
              Zero to production over seven years. Today Anvesa processes millions of documents a day
              for enterprise clients on three continents.
            </p>
            <p>
              I architected the distributed systems on Azure Kubernetes, the RAG pipelines and the
              agentic workflows, and led every layer from the infrastructure underneath to the
              product strategy on top.
            </p>
            <dl className="facts">
              <div><dt>enterprise clients</dt><dd>15+</dd></div>
              <div><dt>continents</dt><dd>3</dd></div>
              <div><dt>in the making since</dt><dd>2017</dd></div>
            </dl>
            <p className="stack quiet">
              Built with Azure Kubernetes Service, Azure OpenAI, .NET Core, Angular and SQL Server.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
