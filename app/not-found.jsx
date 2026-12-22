import Link from 'next/link'

export const metadata = {
  title: 'Page Not Found — Ashok Kumar Kunchala',
  description:
    'This page does not exist. Return to ashokkunchala.com — Technology Leader & Enterprise AI Architect, Head of Technology at Anvesa.',
}

export default function NotFound() {
  return (
    <div className="page" style={{ minHeight: '100vh' }}>
      <div className="page__wide">
        <h1 className="display">That page isn&rsquo;t on file</h1>
        <p className="lead" style={{ margin: '24px 0 36px', maxWidth: '40ch' }}>
          It may have moved, or the address may be mistyped.
        </p>
        <Link href="/" className="button">Go to the home page</Link>
      </div>
    </div>
  )
}
