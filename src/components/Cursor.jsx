import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef()
  const followerRef = useRef()

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let fx = 0, fy = 0
    let rafId

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.left = mouseX + 'px'
        cursorRef.current.style.top = mouseY + 'px'
      }
    }

    const animate = () => {
      fx += (mouseX - fx) * 0.12
      fy += (mouseY - fy) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = fx + 'px'
        followerRef.current.style.top = fy + 'px'
      }
      rafId = requestAnimationFrame(animate)
    }

    const onEnter = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%,-50%) scale(2)'
    }
    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  )
}
