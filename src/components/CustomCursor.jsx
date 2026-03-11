import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const enter = () => setVisible(true)
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseenter', enter)
    document.addEventListener('mouseleave', leave)

    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, select')
      interactives.forEach(el => {
        el.addEventListener('mouseenter', () => setHovering(true))
        el.addEventListener('mouseleave', () => setHovering(false))
      })
    }

    addHoverListeners()
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('resize', checkMobile)
      document.removeEventListener('mouseenter', enter)
      document.removeEventListener('mouseleave', leave)
      observer.disconnect()
    }
  }, [])

  if (isMobile) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        animate={{
          x: pos.x - (hovering ? 20 : 8),
          y: pos.y - (hovering ? 20 : 8),
          width: hovering ? 40 : 16,
          height: hovering ? 40 : 16,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
        style={{
          background: hovering
            ? 'rgba(249, 115, 22, 0.15)'
            : 'rgba(249, 115, 22, 0.8)',
          border: hovering ? '2px solid rgba(249, 115, 22, 0.5)' : 'none',
          mixBlendMode: 'normal',
        }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        animate={{
          x: pos.x - 24,
          y: pos.y - 24,
          opacity: visible ? 0.3 : 0,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.8 }}
        style={{
          width: 48,
          height: 48,
          background: 'radial-gradient(circle, rgba(249,115,22,0.2), transparent 70%)',
        }}
      />
    </>
  )
}
