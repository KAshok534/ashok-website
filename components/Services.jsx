const services = [
  {
    title: 'Design and build an AI system',
    body: 'Production-grade RAG pipelines, agentic workflows and LLM applications on Azure. I lead the whole stack by hand, from architecture to deployment.',
    cta: 'Discuss a project',
  },
  {
    title: 'Fix one that’s already running',
    body: 'I find the performance bottlenecks, cost overruns and reliability gaps, and take a system from working in a demo to holding up under enterprise load.',
    cta: 'Request an audit',
  },
  {
    title: 'Advise your leadership team',
    body: 'For CTOs and engineering leaders adopting enterprise AI: architecture reviews, team guidance and a roadmap that is grounded in production and makes sense to a board.',
    cta: 'Start a conversation',
  },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2 className="display">Three ways to work with me</h2>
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
