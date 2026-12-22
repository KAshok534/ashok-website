import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about__grid">
        <div>
          <h2 className="display">Most people talk about AI. I run it in production.</h2>
          <div className="about__copy body">
            <p className="lead">
              Over 13 years I&rsquo;ve gone from writing my first .NET code at Cognizant to leading
              technology at Anvesa, an AI-native eDiscovery platform on Azure that serves 15+
              enterprise clients across the US, India and Australia.
            </p>
            <p>
              The path wasn&rsquo;t linear. It was a decade of hard architectural decisions,
              rebuilding systems under pressure, learning to lead cross-functional teams, and
              finding out what it takes to ship intelligent products that work outside a demo.
            </p>
            <p>
              Today that means agentic AI, retrieval and LLM workflows that people use every day.
              I care about unit economics, reliability, and building things that last.
            </p>
          </div>
        </div>
        <div className="about__photo">
          <Image
            src="/assets/ashok.png"
            alt="Ashok Kumar Kunchala, Head of Technology at Anvesa"
            fill
            sizes="(max-width: 860px) 90vw, 460px"
          />
        </div>
      </div>
    </section>
  )
}
