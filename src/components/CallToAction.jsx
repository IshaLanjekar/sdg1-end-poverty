import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function MagneticButton({ children, style = {}, onClick }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.25)
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.25)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY, cursor: 'pointer', border: 'none', ...style }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  )
}

export default function CallToAction({ onJoin }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }} className="section-padding">
      {/* background */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0f2440, #0f172a, #0f172a)' }} />
        <motion.div
          style={{ position: 'absolute', inset: 0 }}
          animate={{
            background: [
              'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(249,115,22,0.15) 0%, transparent 70%)',
              'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(56,189,248,0.12) 0%, transparent 70%)',
              'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(251,191,36,0.1) 0%, transparent 70%)',
              'radial-gradient(ellipse 60% 50% at 30% 50%, rgba(249,115,22,0.15) 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* floating blurs */}
      <motion.div
        style={{ position: 'absolute', top: '20%', left: '10%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(249,115,22,0.08)', filter: 'blur(40px)' }}
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        style={{ position: 'absolute', bottom: '20%', right: '10%', width: 100, height: 100, borderRadius: '50%', background: 'rgba(56,189,248,0.08)', filter: 'blur(40px)' }}
        animate={{ y: [0, 15, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div ref={ref} className="section-container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-badge" style={{
            background: 'rgba(249,115,22,0.1)',
            border: '1px solid rgba(249,115,22,0.2)',
            color: '#f97316',
            marginBottom: 32,
          }}>
            Take Action Now
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="section-title"
          style={{ marginTop: 32 }}
        >
          <span style={{ background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Be Part of
          </span>
          <br />
          <span style={{ background: 'linear-gradient(to right, #f97316, #fbbf24, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            The Change
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="section-desc"
          style={{ marginBottom: 56 }}
        >
          Every action counts. Whether you donate, volunteer, or spread awareness —
          you have the power to transform lives and help end poverty for good.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, marginBottom: 64 }}
        >
          <MagneticButton onClick={onJoin} style={{
            padding: '18px 36px',
            background: 'linear-gradient(135deg, #f97316, #ea580c)',
            color: '#fff', fontWeight: 700, borderRadius: 16, fontSize: 18,
            boxShadow: '0 8px 32px rgba(249,115,22,0.3)',
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              Join the Initiative
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </span>
          </MagneticButton>

          <MagneticButton style={{
            padding: '18px 36px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.8)',
            fontWeight: 700, borderRadius: 16, fontSize: 18,
          }}>
            Donate Now
          </MagneticButton>

          <MagneticButton style={{
            padding: '18px 36px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.8)',
            fontWeight: 700, borderRadius: 16, fontSize: 18,
          }}>
            Spread Awareness
          </MagneticButton>
        </motion.div>

        {/* trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{
            display: 'flex', flexWrap: 'wrap',
            justifyContent: 'center', alignItems: 'center',
            gap: 24, color: 'rgba(255,255,255,0.3)', fontSize: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex' }}>
              {['🧑‍🤝‍🧑', '👥', '🌍', '💛'].map((emoji, i) => (
                <span key={i} style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  border: '2px solid #0f172a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, marginLeft: i > 0 ? -8 : 0,
                }}>
                  {emoji}
                </span>
              ))}
            </div>
            <span>10M+ supporters worldwide</span>
          </div>
          <span>·</span>
          <span>190+ countries reached</span>
          <span>·</span>
          <span>UN SDG Partner</span>
        </motion.div>
      </div>
    </div>
  )
}
