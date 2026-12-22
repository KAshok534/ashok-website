'use client'

import { useState } from 'react'

export default function ShareButtons({ title, slug }) {
  const [copied, setCopied] = useState(false)
  const url = `https://ashokkunchala.com/blog/${slug}`
  const linkedInUrl = `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`

  const copyLink = () => {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      })
      .catch(() => {})
  }

  return (
    <div className="share">
      <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="textlink">Share on LinkedIn</a>
      <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="textlink">Share on X</a>
      <button type="button" onClick={copyLink} className="textlink">{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
  )
}
