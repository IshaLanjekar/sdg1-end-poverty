import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ─── animated counter ─── */
function AnimatedCounter({ end, duration = 2, suffix = '', prefix = '', decimals = 0 }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimated.current) return
    hasAnimated.current = true
    const startTime = performance.now()
    const step = (now) => {
      const elapsed = (now - startTime) / (duration * 1000)
      const progress = Math.min(elapsed, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(end * eased)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, end, duration])

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.floor(count)
  return <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>{prefix}{formatted}{suffix}</span>
}

/* ─── progress bar ─── */
function ProgressBar({ value, label, color, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <div ref={ref} style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
        <span style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</span>
        <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>{value}%</span>
      </div>
      <div style={{ height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 9999, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.5, delay, ease: 'easeOut' }}
          style={{ height: '100%', borderRadius: 9999, background: color }}
        />
      </div>
    </div>
  )
}

const stats = [
  { number: 700, suffix: 'M+', label: 'People in Extreme Poverty', desc: 'Living on less than $2.15/day', icon: '🌍' },
  { number: 1, suffix: ' in 10', label: 'Struggle with Basic Needs', desc: 'Lack food, water, or shelter', icon: '⚡' },
  { number: 244, suffix: 'M', label: 'Children Out of School', desc: 'Denied access to education', icon: '📚' },
  { number: 3.6, suffix: 'B', label: 'Lack Healthcare Access', desc: 'No essential health services', icon: '❤️‍🩹', decimals: 1 },
]

const regions = [
  { label: 'Sub-Saharan Africa', value: 35, color: 'linear-gradient(to right, #ef4444, #f87171)' },
  { label: 'South Asia', value: 22, color: 'linear-gradient(to right, #f59e0b, #fbbf24)' },
  { label: 'East Asia & Pacific', value: 8, color: 'linear-gradient(to right, #3b82f6, #60a5fa)' },
  { label: 'Latin America', value: 5, color: 'linear-gradient(to right, #10b981, #34d399)' },
  { label: 'Rest of World', value: 3, color: 'linear-gradient(to right, #8b5cf6, #a78bfa)' },
]

export default function Impact() {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #0f172a 0%, rgba(15,36,64,0.2) 50%, #0f172a 100%)',
    }} className="section-padding">
      {/* dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.02,
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
        {/* header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
        >
          <span className="section-badge" style={{
            background: 'rgba(56,189,248,0.1)',
            border: '1px solid rgba(56,189,248,0.2)',
            color: '#38bdf8',
          }}>
            Real-World Impact
          </span>
          <h2 className="section-title">
            <span style={{ background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.6))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              The Numbers Tell
            </span>
            <br />
            <span style={{ background: 'linear-gradient(to right, #38bdf8, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              A Powerful Story
            </span>
          </h2>
          <p className="section-desc">
            Behind every statistic is a human story. These numbers represent real people
            facing real challenges — and the scale of the opportunity for change.
          </p>
        </motion.div>

        {/* stats grid */}
        <div className="grid-4" style={{ marginBottom: 80 }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card"
              style={{
                background: 'rgba(255,255,255,0.03)',
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: 32, display: 'block', marginBottom: 16 }}>{stat.icon}</span>
              <div style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900, marginBottom: 8,
                background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                <AnimatedCounter end={stat.number} suffix={stat.suffix} decimals={stat.decimals || 0} duration={2.5} />
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginBottom: 4 }}>{stat.label}</h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{stat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* poverty by region */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          style={{
            maxWidth: 720, margin: '0 auto',
            padding: 40, borderRadius: 24,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <h3 style={{
            fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 8,
            background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Extreme Poverty by Region
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, textAlign: 'center', marginBottom: 40 }}>
            Percentage of population living below the international poverty line
          </p>
          {regions.map((r, i) => (
            <ProgressBar key={i} value={r.value} label={r.label} color={r.color} delay={i * 0.15} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
