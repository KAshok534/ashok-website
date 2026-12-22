import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getPost, getPosts } from '@/lib/posts'
import { formatDate } from '@/lib/date'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import PostCard from '@/components/PostCard'
import ShareButtons from '@/components/ShareButtons'

export async function generateStaticParams() {
  const posts = getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  const url = `${SITE_URL}/blog/${slug}`
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    keywords: post.frontmatter.tags,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${post.frontmatter.title} | Ashok Kumar Kunchala`,
      description: post.frontmatter.excerpt,
      url,
      type: 'article',
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.date,
      authors: ['Ashok Kumar Kunchala'],
      tags: post.frontmatter.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
    },
  }
}

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const allPosts = getPosts()
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2)

  const articleSchema = articleJsonLd(post, slug)
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: 'Home', url: SITE_URL },
    { name: 'Journal', url: `${SITE_URL}/blog` },
    { name: post.frontmatter.title, url: `${SITE_URL}/blog/${slug}` },
  ])

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="article page__narrow">
        <Link href="/blog" className="textlink">All posts</Link>
        <h1>{post.frontmatter.title}</h1>
        {post.frontmatter.excerpt && <p className="lead">{post.frontmatter.excerpt}</p>}

        <div className="byline">
          <Image src="/assets/ashok.png" alt="" width={52} height={52} />
          <div>
            <strong>Ashok Kumar Kunchala</strong>
            <span className="quiet">
              <time dateTime={post.frontmatter.date}>{formatDate(post.frontmatter.date)}</time>
              {post.frontmatter.readTime ? `, ${post.frontmatter.readTime}` : ''}
            </span>
          </div>
        </div>

        <div className="prose">
          <MDXRemote source={post.content} />
        </div>

        <div className="article__end">
          {post.frontmatter.tags?.length > 0 && (
            <span className="quiet">Filed under {post.frontmatter.tags.join(', ')}</span>
          )}
          <ShareButtons title={post.frontmatter.title} slug={slug} />
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <div className="page__narrow" style={{ marginTop: 96 }}>
          <h2 className="title">Keep reading</h2>
          <ul className="posts">
            {relatedPosts.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
