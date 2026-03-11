import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  HiOutlineExclamation,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineHome,
  HiOutlineHeart,
} from 'react-icons/hi'

const problems = [
  {
    icon: HiOutlineExclamation,
    title: 'Hunger & Malnutrition',
    description: 'Nearly 735 million people face chronic hunger. Malnutrition stunts children\'s growth and limits their potential for a productive life.',
    gradient: 'linear-gradient(135deg, rgba(239,68,68,0.15) 0%, rgba(239,68,68,0.03) 100%)',
    iconBg: 'rgba(239,68,68,0.15)',
    iconColor: '#f87171',
    hoverBorder: 'rgba(239,68,68,0.3)',
    image: '/images/hunger.png',
  },
  {
    icon: HiOutlineBriefcase,
    title: 'Unemployment',
    description: 'Hundreds of millions lack decent work opportunities. Youth unemployment creates cycles of poverty that persist across generations.',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(245,158,11,0.03) 100%)',
    iconBg: 'rgba(245,158,11,0.15)',
    iconColor: '#fbbf24',
    hoverBorder: 'rgba(245,158,11,0.3)',
    image: '/images/unemployment.png',
  },
  {
    icon: HiOutlineAcademicCap,
    title: 'Lack of Education',
    description: '244 million children and youth are out of school. Without education, breaking free from poverty becomes nearly impossible.',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0.03) 100%)',
    iconBg: 'rgba(59,130,246,0.15)',
    iconColor: '#60a5fa',
    hoverBorder: 'rgba(59,130,246,0.3)',
    image: '/images/education.png',
  },
  {
    icon: HiOutlineHome,
    title: 'Poor Living Conditions',
    description: 'Over 1 billion people live in slums and informal settlements with no access to clean water, sanitation, or adequate shelter.',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(16,185,129,0.03) 100%)',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#34d399',
    hoverBorder: 'rgba(16,185,129,0.3)',
    image: '/images/living.png',
  },
  {
    icon: HiOutlineHeart,
    title: 'Limited Healthcare',
    description: 'Half the world lacks access to essential health services. Preventable diseases claim millions of lives each year in developing nations.',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(236,72,153,0.03) 100%)',
    iconBg: 'rgba(236,72,153,0.15)',
    iconColor: '#f472b6',
    hoverBorder: 'rgba(236,72,153,0.3)',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=250&fit=crop&q=80',
  },
]

function ProblemCard({ problem, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = problem.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      style={{ width: '100%' }}
    >
      <div
        className="card"
        style={{
          background: problem.gradient,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = problem.hoverBorder }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
      >
        {/* Image */}
        <div style={{
          width: '100%',
          height: 180,
          overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src={problem.image}
            alt={problem.title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {/* gradient overlay at bottom of image */}
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: 60,
            background: 'linear-gradient(to top, rgba(15,23,42,0.9), transparent)',
          }} />
        </div>

        {/* Content */}
        <div style={{ padding: '24px 28px 28px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: 16,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: problem.iconBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon size={22} color={problem.iconColor} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: 0 }}>
              {problem.title}
            </h3>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontSize: 14, margin: 0 }}>
            {problem.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Problems() {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #0f172a 0%, rgba(30,41,59,0.5) 50%, #0f172a 100%)',
    }} className="section-padding">
      <div className="section-container">
        {/* header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="section-header"
        >
          <span className="section-badge" style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.2)',
            color: '#f87171',
          }}>
            Understanding the Challenge
          </span>
          <h2 className="section-title">
            <span style={{ background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.6))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              The Root Causes of
            </span>
            <br />
            <span style={{ background: 'linear-gradient(to right, #f87171, #fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Global Poverty
            </span>
          </h2>
          <p className="section-desc">
            Poverty is a complex, interconnected challenge. Understanding its root causes
            is the first step toward building effective, lasting solutions.
          </p>
        </motion.div>

        {/* top row: 3 cards */}
        <div className="grid-3">
          {problems.slice(0, 3).map((p, i) => (
            <ProblemCard key={i} problem={p} index={i} />
          ))}
        </div>

        {/* bottom row: 2 cards centered */}
        <div style={{ maxWidth: 880, margin: '24px auto 0' }}>
          <div className="grid-2">
            {problems.slice(3).map((p, i) => (
              <ProblemCard key={i + 3} problem={p} index={i + 3} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
