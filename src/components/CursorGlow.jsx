import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let x = -100, y = -100, rx = -100, ry = -100, raf, down = false
    const move = (e) => { x = e.clientX; y = e.clientY }
    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      dot.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }
    const over = (e) => {
      ring.classList.toggle('is-hover', !!e.target.closest('a,button,.skill-pill,input,textarea'))
    }
    const dn = () => ring.classList.add('is-down')
    const up = () => ring.classList.remove('is-down')

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mousedown', dn)
    window.addEventListener('mouseup', up)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', dn)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  return (<><div ref={dotRef} className="cursor-dot" aria-hidden="true" /><div ref={ringRef} className="cursor-ring" aria-hidden="true" /></>)
}
