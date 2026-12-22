import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Ashok Kumar Kunchala</p>
      <nav aria-label="Footer">
        <a href="https://linkedin.com/in/ashok-kumar-kunchala" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:ashok@ashokkunchala.com">Email</a>
        <Link href="/blog">Journal</Link>
        <a href="/feed.xml">RSS</a>
      </nav>
    </footer>
  )
}
