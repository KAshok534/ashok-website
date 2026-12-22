import Link from 'next/link'
import { formatDate } from '@/lib/date'

export default function PostCard({ post, as: Heading = 'h3' }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post">
      <Heading><span>{post.title}</span></Heading>
      {post.excerpt && <p>{post.excerpt}</p>}
      <span className="quiet">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.readTime ? `, ${post.readTime}` : ''}
      </span>
    </Link>
  )
}
