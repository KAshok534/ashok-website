import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const alt =
  'Ashok Kumar Kunchala — Technology Leader & Enterprise AI Architect'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Share card in the site palette, with the highlighter as its one accent.
// Uses the platform default font (no remote fetch) so the build stays robust.
export default function OpengraphImage() {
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
          <span>ashokkunchala.com</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -4 }}>Ashok Kumar</div>
          <div style={{ fontSize: 96, lineHeight: 1.1, letterSpacing: -4 }}>Kunchala</div>
          <div style={{ marginTop: 22, padding: '4px 16px', fontSize: 34, color: '#0a1230', background: '#ffe34d' }}>
            Enterprise AI that holds up in production
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#b3c0ec' }}>Head of Technology at Anvesa</div>
      </div>
    ),
    { ...size }
  )
}
