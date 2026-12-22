// Told in general terms: no client names, case details or screenshots.
const cases = [
  {
    title: 'Cutting a cloud bill by over 80%',
    body: [
      'A production platform on Azure was costing far more than it needed to. I started with the consumption data, to see where the money was really going.',
      'Then I re-architected, right-sized what was left, and moved the infrastructure into code.',
    ],
    result: 'The production Azure bill fell by over 80%.',
    stack: 'Azure, Kubernetes, Bicep and Terraform',
  },
  {
    title: 'AI agents that check each other',
    body: [
      'One model’s answer isn’t enough when a legal team relies on the result. So I designed a pipeline where the work is challenged before anyone sees it.',
      'One agent extracts the information. A second agent reviews that work and pushes back on it.',
    ],
    result: 'Results reach a person only after a second agent has reviewed them.',
    stack: 'Claude, Azure, .NET, C# and Python',
  },
]

export default function Cases() {
  return (
    <section id="cases" className="section">
      <div className="wrap">
        <h2 className="display">Two problems, solved in production</h2>
        <div className="services__list">
          {cases.map((c) => (
            <article key={c.title} className="service">
              <h3>{c.title}</h3>
              <div className="case__copy">
                {c.body.map((p) => <p key={p} className="body">{p}</p>)}
                <p className="case__result">{c.result}</p>
                <p className="quiet">Built with {c.stack}.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
