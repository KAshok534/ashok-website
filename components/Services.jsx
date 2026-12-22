const services = [
  {
    title: 'Design and build an AI system',
    body: 'Production-grade RAG pipelines, agentic workflows and LLM applications on Azure. I lead the whole stack by hand, from architecture to deployment.',
    cta: 'Discuss a project',
  },
  {
    title: 'Fix one that’s already running',
    body: 'I review it for reliability, cost and security, and give you a written report on what to change first. A good fit when a pilot works in a demo but not in production.',
    cta: 'Request an audit',
  },
  {
    title: 'Change models without losing quality',
    body: 'Move between LLM providers or model sizes to control cost, with tests that show the quality of the answers held.',
    cta: 'Plan a migration',
  },
  {
    title: 'Advise your leadership team',
    body: 'For CTOs, founders and engineering leaders adopting enterprise AI: architecture reviews, team guidance and a roadmap that is grounded in production and makes sense to a board.',
    cta: 'Start a conversation',
  },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2 className="display">Four ways to work with me</h2>
        <div className="services__list">
          {services.map((s) => (
            <article key={s.title} className="service">
              <h3>{s.title}</h3>
              <div>
                <p className="body">{s.body}</p>
                <a href="#contact" className="textlink">{s.cta}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
