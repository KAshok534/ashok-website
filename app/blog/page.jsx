import Link from 'next/link'
import { getPosts } from '@/lib/posts'
import { blogJsonLd } from '@/lib/seo'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'Journal — Notes on AI & Engineering',
  description:
    'Ashok Kumar Kunchala writes about building enterprise AI systems, RAG architecture, Azure, and engineering leadership. Real lessons from production — not theory.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Journal — Ashok Kumar Kunchala',
    description: 'Real lessons from building enterprise AI systems. RAG, Agentic AI, Azure, and engineering leadership.',
    url: 'https://ashokkunchala.com/blog',
  },
}

export default function BlogPage() {
  let posts = []
  try {
    posts = getPosts()
  } catch {
    posts = []
  }

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd(posts)) }}
      />
      <div className="page__wide">
        <h1 className="display">Notes on AI and engineering</h1>
        <p className="lead" style={{ maxWidth: '44ch', marginTop: 24 }}>
          Real lessons from building enterprise AI systems in production.
        </p>
        {posts.length ? (
          <ul className="posts">
            {posts.map((post) => <li key={post.slug}><PostCard post={post} as="h2" /></li>)}
          </ul>
        ) : (
          <p className="posts">
            The first post is on its way.{' '}
            <Link href="/" className="textlink">Go to the home page</Link>
          </p>
        )}
      </div>
    </div>
  )
}
