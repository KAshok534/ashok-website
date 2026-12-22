import './globals.css'
import { Archivo } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MotionProvider from '@/components/MotionProvider'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

// One family does everything. Its width axis separates headlines (wide)
// from reading text (normal).
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  axes: ['wdth'],
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Ashok Kumar Kunchala — Technology Leader & Enterprise AI Architect',
    template: '%s | Ashok Kumar Kunchala',
  },
  description:
    'Ashok Kumar Kunchala is a Technology Leader and Enterprise AI Architect with 13+ years experience. Head of Technology at Anvesa. Expert in RAG, Agentic AI, Azure OpenAI, and enterprise cloud-native systems. Serving 15+ clients across US, India, Australia.',
  keywords: [
    'Ashok Kumar Kunchala',
    'Enterprise AI Architect',
    'Head of Technology',
    'Anvesa',
    'RAG Architecture',
    'Agentic AI',
    'Azure Cloud',
    'LLM',
    'Technology Leader',
    'Hyderabad',
    'eDiscovery',
    'Cloud-Native',
  ],
  authors: [{ name: 'Ashok Kumar Kunchala', url: 'https://ashokkunchala.com' }],
  creator: 'Ashok Kumar Kunchala',
  metadataBase: new URL('https://ashokkunchala.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ashokkunchala.com',
    siteName: 'Ashok Kumar Kunchala',
    title: 'Ashok Kumar Kunchala — Technology Leader & Enterprise AI Architect',
    description:
      'Building production-ready AI systems for enterprise. 13+ years · 15+ global clients · Azure · LLM · Agentic AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashok Kumar Kunchala — Technology Leader & Enterprise AI Architect',
    description:
      'Building production-ready AI systems for enterprise. 13+ years · 15+ global clients.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://ashokkunchala.com',
    types: {
      'application/rss+xml': 'https://ashokkunchala.com/feed.xml',
    },
  },
}

export const viewport = {
  themeColor: '#07123a',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={archivo.variable}
    >
      <body>
        <MotionProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
