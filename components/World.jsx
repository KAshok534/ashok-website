'use client'

/*
 * World — the fixed 3D scene behind the home page.
 * three.js loads after the page is readable, so the copy never waits for it.
 * With reduced motion it draws one still frame. Without WebGL2 the page simply
 * keeps its plain ink-blue background.
 */

import { useEffect, useRef } from 'react'

export default function World() {
  const ref = useRef(null)

  useEffect(() => {
    let dispose = null
    let cancelled = false
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    import('@/lib/world/createWorld')
      .then(({ createWorld }) => {
        if (cancelled || !ref.current) return
        dispose = createWorld(ref.current, { still })
        ref.current.dataset.ready = 'true'
      })
      .catch((err) => console.warn('3D scene unavailable, showing the plain page.', err))

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return <canvas ref={ref} className="world" aria-hidden="true" />
}
