import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCurrencyDollar,
  HiOutlineUserGroup,
  HiOutlineHeart,
  HiOutlineGlobe,
} from 'react-icons/hi'

const solutions = [
  {
    step: '01', icon: HiOutlineAcademicCap, title: 'Quality Education',
    description: 'Providing universal access to quality education, from early childhood through vocational training, to build skills that break the poverty cycle.',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
    iconColor: '#60a5fa',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=220&fit=crop&q=80',
  },
  {
    step: '02', icon: HiOutlineBriefcase, title: 'Job Creation',
    description: 'Creating sustainable employment through skills development, entrepreneurship support, and investment in emerging industries.',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    iconColor: '#fbbf24',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=220&fit=crop&q=80',
  },
  {
    step: '03', icon: HiOutlineCurrencyDollar, title: 'Microfinance Access',
    description: 'Empowering families with access to microloans, savings programs, and financial literacy to start businesses and build assets.',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #10b981, #34d399)',
    iconColor: '#34d399',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=220&fit=crop&q=80',
  },
  {
    step: '04', icon: HiOutlineUserGroup, title: 'Community Development',
    description: 'Strengthening communities through infrastructure investment, clean water access, and sustainable agricultural practices.',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(139,92,246,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
    iconColor: '#a78bfa',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=220&fit=crop&q=80',
  },
  {
    step: '05', icon: HiOutlineHeart, title: 'Healthcare Access',
    description: 'Expanding healthcare infrastructure, training local health workers, and ensuring access to essential medicines and preventive care.',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.12) 0%, rgba(236,72,153,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #ec4899, #f472b6)',
    iconColor: '#f472b6',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=220&fit=crop&q=80',
  },
  {
    step: '06', icon: HiOutlineGlobe, title: 'Policy & Partnerships',
    description: 'Advocating for equitable policies, international cooperation, and public-private partnerships that address systemic inequality.',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.03) 100%)',
    badgeColor: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
    iconColor: '#22d3ee',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=220&fit=crop&q=80',
  },
]

function SolutionCard({ solution, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = solution.icon
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      style={{ width: '100%' }}
    >
      <div
        className="card"
        style={{
          background: solution.gradient,
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
        }}
      >
        {/* step badge */}
        <div style={{
          position: 'absolute', top: 12, right: 16, zIndex: 2,
          padding: '4px 12px', borderRadius: 9999,
          background: solution.badgeColor,
          color: '#fff', fontSize: 11, fontWeight: 700,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}>
          Step {solution.step}
        </div>

        {/* Image */}
        <div style={{
          width: '100%',
          height: 170,
          overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src={solution.image}
            alt={solution.title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {/* gradient overlay */}
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: 60,
            background: 'linear-gradient(to top, rgba(15,23,42,0.9), transparent)',
          }} />
        </div>

        {/* Content */}
        <div style={{ padding: '20px 28px 28px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: 14,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: 'rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon size={22} color={solution.iconColor} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: 0 }}>
              {solution.title}
            </h3>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            {solution.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Solutions() {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #0f172a 0%, rgba(30,41,59,0.3) 50%, #0f172a 100%)',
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
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.2)',
            color: '#34d399',
          }}>
            Pathways to Change
          </span>
          <h2 className="section-title">
            <span style={{ background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.6))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Solutions That Create
            </span>
            <br />
            <span style={{ background: 'linear-gradient(to right, #34d399, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Lasting Impact
            </span>
          </h2>
          <p className="section-desc">
            Ending poverty requires a comprehensive approach. These proven strategies,
            when implemented together, create sustainable pathways out of poverty.
          </p>
        </motion.div>

        {/* cards grid */}
        <div className="grid-3">
          {solutions.map((s, i) => (
            <SolutionCard key={i} solution={s} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
