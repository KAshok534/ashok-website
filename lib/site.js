// ─── Single source of truth for site-wide facts ──────────────────────
// Used by metadata, JSON-LD structured data, sitemap, RSS feed, and OG
// images so every machine-readable surface stays in sync.

export const SITE_URL = 'https://ashokkunchala.com'

export const SITE = {
  name: 'Ashok Kumar Kunchala',
  shortName: 'Ashok Kunchala',
  url: SITE_URL,
  title: 'Ashok Kumar Kunchala — Technology Leader & Enterprise AI Architect',
  description:
    'Ashok Kumar Kunchala architects, leads and ships enterprise AI that runs in production. Head of Technology at Anvesa, leading 15+ people and serving 15+ enterprise clients across the US, India and Australia.',
  locale: 'en_US',
}

// Canonical identity record. This is the entity we want Google and AI
// assistants to resolve "Ashok Kumar Kunchala" to.
export const PERSON = {
  name: 'Ashok Kumar Kunchala',
  givenName: 'Ashok Kumar',
  familyName: 'Kunchala',
  jobTitle: 'Head of Technology',
  alternateTitle: 'Technology Leader & Enterprise AI Architect',
  email: 'ashok@ashokkunchala.com',
  image: `${SITE_URL}/assets/ashok.png`,
  url: SITE_URL,
  description:
    'Technology leader and enterprise AI architect with 13+ years of experience. Founding engineer and now Head of Technology at Anvesa, leading 15+ people and serving 15+ enterprise clients across the US, India and Australia.',
  sameAs: [
    'https://www.linkedin.com/in/ashok-kumar-kunchala',
  ],
  knowsAbout: [
    'Agentic AI',
    'RAG Architecture',
    'Retrieval-Augmented Generation',
    'Large Language Models',
    'Azure OpenAI',
    'Azure Cloud',
    'Enterprise AI Systems',
    'Cloud-Native Architecture',
    'Kubernetes',
    'Docker',
    'Terraform',
    'Cloud Security',
    'Cloud Cost Optimization',
    '.NET Core',
    'Python',
    'React',
    'Angular',
    'Product Engineering',
    'Engineering Leadership',
    'eDiscovery',
  ],
  worksFor: {
    name: 'Anvesa',
    url: 'https://anvesa.ai',
  },
  alumniOf: [
    {
      name: 'Jawaharlal Nehru Technological University Kakinada',
      url: 'https://jntuk.edu.in',
    },
    {
      name: 'Cognizant Technology Solutions',
    },
  ],
  address: {
    locality: 'Hyderabad',
    region: 'Telangana',
    country: 'IN',
  },
}
