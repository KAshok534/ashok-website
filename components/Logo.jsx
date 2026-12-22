// An A built from two folded pages, its crossbar a highlighter stroke.
export default function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M26 8h12L20 56H6z" fill="#EEF2FF" />
      <path d="M38 8 58 56H44L31 24z" fill="#8FA4F2" />
      <path d="M17 36h34l3.4 9H13.6z" fill="#FFE34D" />
    </svg>
  )
}
