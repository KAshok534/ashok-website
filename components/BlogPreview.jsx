import Link from 'next/link'
import PostCard from './PostCard'

export default function BlogPreview({ posts }) {
  if (!posts?.length) return null
  return (
    <section id="blog" className="section">
      <div className="wrap">
        <div className="journal__head">
          <h2 className="title">Lessons from production</h2>
          <Link href="/blog" className="textlink">Read the journal</Link>
        </div>
        <ul className="posts">
          {posts.map((post) => <li key={post.slug}><PostCard post={post} /></li>)}
        </ul>
      </div>
    </section>
  )
}
