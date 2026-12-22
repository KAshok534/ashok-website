import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about__grid">
        <div>
          <h2 className="display">Most people talk about AI. I run it in production.</h2>
          <div className="about__copy body">
            <p className="lead">
              In 13 years I&rsquo;ve gone from risk systems for American Express, at Cognizant, to
              legal tech. In 2017 I joined as a founding engineer on what became Anvesa, an AI-native
              eDiscovery platform. Today I&rsquo;m its Head of Technology.
            </p>
            <p>
              I lead 15+ people across engineering, data science, QA and front end. I shape product
              and technology strategy at board level, and I own the technology budget and vendor
              contracts.
            </p>
            <p>
              I still design and ship alongside the team. That means agents that check each
              other&rsquo;s output, evaluation sets that show whether answers are grounded, and model
              costs kept under control.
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
