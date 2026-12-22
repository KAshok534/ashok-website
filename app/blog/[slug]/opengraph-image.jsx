import { ImageResponse } from 'next/og'
import { getPost, getPosts } from '@/lib/posts'

export const runtime = 'nodejs'
export const alt = 'Ashok Kumar Kunchala — Journal'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

// Per-post share card. Renders the post title in the site palette so
// shared links and the BlogPosting image schema get a real, on-topic image.
export default async function PostOgImage({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  const title = post?.frontmatter?.title || 'Notes on AI & Engineering'
  const readTime = post?.frontmatter?.readTime || ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#07123a',
          padding: '68px 76px',
          color: '#eef2ff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 28, color: '#b3c0ec' }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <path d="M26 8h12L20 56H6z" fill="#EEF2FF" />
            <path d="M38 8 58 56H44L31 24z" fill="#8FA4F2" />
            <path d="M17 36h34l3.4 9H13.6z" fill="#FFE34D" />
          </svg>
          <span>{readTime}</span>
        </div>
        <div style={{ display: 'flex', fontSize: title.length > 60 ? 66 : 80, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1040 }}>
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#b3c0ec' }}>Ashok Kumar Kunchala</div>
      </div>
    ),
    { ...size }
  )
}
