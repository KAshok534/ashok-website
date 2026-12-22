'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'

const links = [
  { label: 'About', id: 'about' },
  { label: 'Career', id: 'timeline' },
  { label: 'Anvesa', id: 'work' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Services', id: 'services' },
  { label: 'Journal', id: 'blog', page: '/blog' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const home = pathname === '/'
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.9 || pathname !== '/')
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // Mark the section in the middle of the screen
  useEffect(() => {
    setActive(null)
    if (!home) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
        else setActive((cur) => (cur === e.target.id ? null : cur))
      }),
      { rootMargin: '-50% 0px -49% 0px' }
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [home])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = links.map((l) => {
    const current = home ? active === l.id : l.page && pathname.startsWith(l.page)
    const props = {
      onClick: () => setOpen(false),
      'aria-current': current ? 'true' : undefined,
    }
    if (l.page) return <Link href={l.page} {...props} key={l.id}>{l.label}</Link>
    return home
      ? <a href={`#${l.id}`} {...props} key={l.id}>{l.label}</a>
      : <Link href={`/#${l.id}`} {...props} key={l.id}>{l.label}</Link>
  })

  return (
    <>
      <header className="nav" data-solid={solid && !open}>
        <Link href="/" className="brand" onClick={() => { setOpen(false); if (home) window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <Logo />
          Ashok Kunchala
        </Link>
        <nav className="nav__links" aria-label="Main">{items}</nav>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      {open && <nav id="menu" className="menu" aria-label="Main">{items}</nav>}
    </>
  )
}
