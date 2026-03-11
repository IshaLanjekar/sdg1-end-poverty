import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiCheckCircle } from 'react-icons/hi'

export default function JoinModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', contribution: '' })
  const [submitted, setSubmitted] = useState(false)
  const [voices, setVoices] = useState([
    { name: 'Ananya S.', contribution: 'I can teach underprivileged children in my neighborhood after school.', time: '2 hours ago' },
    { name: 'Carlos M.', contribution: 'I want to organize food drives in my community every month.', time: '5 hours ago' },
    { name: 'Fatima K.', contribution: 'I can provide free healthcare check-ups at local community centers.', time: '1 day ago' },
    { name: 'James O.', contribution: 'I will mentor young entrepreneurs to start small businesses.', time: '1 day ago' },
    { name: 'Priya R.', contribution: 'I can volunteer to build affordable housing with local NGOs.', time: '2 days ago' },
  ])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.contribution) {
      setVoices([{ name: formData.name, contribution: formData.contribution, time: 'Just now' }, ...voices])
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', phone: '', contribution: '' })
      }, 3000)
    }
  }

  const totalVoices = 10847 + voices.length

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, zIndex: 9990,
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: 860,
              maxHeight: '90vh', overflowY: 'auto',
              background: 'linear-gradient(135deg, #1e293b, #0f172a)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 24, padding: 0,
              boxShadow: '0 25px 80px rgba(0,0,0,0.5)',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '32px 36px 0',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            }}>
              <div>
                <span style={{
                  display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
                  background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)',
                  color: '#f97316', fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
                  textTransform: 'uppercase', marginBottom: 16,
                }}>
                  Join the Movement
                </span>
                <h2 style={{
                  fontSize: 28, fontWeight: 800, marginBottom: 8,
                  background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  Make Your Voice Count
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, lineHeight: 1.6 }}>
                  Share what you can do for your community. Your pledge joins <span style={{ color: '#f97316', fontWeight: 600 }}>{totalVoices.toLocaleString()}</span> global voices committed to ending poverty.
                </p>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12, padding: 8, cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
                  flexShrink: 0, marginLeft: 16,
                }}
              >
                <HiX size={20} />
              </button>
            </div>

            {/* Body — two columns */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr',
              gap: 0, padding: '28px 36px 36px',
            }}>
              {/* On larger screens, show side by side */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 28,
              }}>
                {/* Form */}
                <div>
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                          textAlign: 'center', padding: '48px 24px',
                          background: 'rgba(16,185,129,0.08)',
                          border: '1px solid rgba(16,185,129,0.2)',
                          borderRadius: 20,
                        }}
                      >
                        <HiCheckCircle size={48} color="#34d399" style={{ marginBottom: 16 }} />
                        <h3 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
                          Thank You, {formData.name}!
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                          Your pledge has been added to the global movement.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                      >
                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
                            Full Name *
                          </label>
                          <input
                            name="name" value={formData.name} onChange={handleChange} required
                            placeholder="Your name"
                            style={{
                              width: '100%', padding: '12px 16px', borderRadius: 12,
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#fff', fontSize: 14, outline: 'none',
                              transition: 'border-color 0.3s',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(249,115,22,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                          />
                        </div>

                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
                            Email Address *
                          </label>
                          <input
                            name="email" type="email" value={formData.email} onChange={handleChange} required
                            placeholder="you@example.com"
                            style={{
                              width: '100%', padding: '12px 16px', borderRadius: 12,
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#fff', fontSize: 14, outline: 'none',
                              transition: 'border-color 0.3s',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(249,115,22,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                          />
                        </div>

                        <div style={{ marginBottom: 18 }}>
                          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
                            Phone Number
                          </label>
                          <input
                            name="phone" type="tel" value={formData.phone} onChange={handleChange}
                            placeholder="+91 98765 43210"
                            style={{
                              width: '100%', padding: '12px 16px', borderRadius: 12,
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#fff', fontSize: 14, outline: 'none',
                              transition: 'border-color 0.3s',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(249,115,22,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                          />
                        </div>

                        <div style={{ marginBottom: 24 }}>
                          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
                            What can you do for the community? *
                          </label>
                          <textarea
                            name="contribution" value={formData.contribution} onChange={handleChange} required
                            placeholder="e.g. I can teach children, organize food drives, provide free medical check-ups..."
                            rows={3}
                            style={{
                              width: '100%', padding: '12px 16px', borderRadius: 12,
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#fff', fontSize: 14, outline: 'none',
                              resize: 'vertical', fontFamily: 'inherit',
                              transition: 'border-color 0.3s',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(249,115,22,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          style={{
                            width: '100%', padding: '14px 24px',
                            background: 'linear-gradient(135deg, #f97316, #ea580c)',
                            color: '#fff', fontWeight: 700, fontSize: 16,
                            borderRadius: 14, border: 'none', cursor: 'pointer',
                            boxShadow: '0 8px 24px rgba(249,115,22,0.25)',
                          }}
                        >
                          Submit My Pledge ✊
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>

                {/* Global Voices / Community Thoughts */}
                <div>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginBottom: 16,
                  }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>
                      🌍 Global Voices
                    </h3>
                    <span style={{
                      padding: '4px 12px', borderRadius: 9999,
                      background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)',
                      color: '#38bdf8', fontSize: 12, fontWeight: 600,
                    }}>
                      {totalVoices.toLocaleString()} pledges
                    </span>
                  </div>

                  <div style={{
                    maxHeight: 380, overflowY: 'auto', paddingRight: 4,
                    display: 'flex', flexDirection: 'column', gap: 12,
                  }}>
                    {voices.map((voice, i) => (
                      <motion.div
                        key={`${voice.name}-${i}`}
                        initial={i === 0 && voice.time === 'Just now' ? { opacity: 0, y: -10 } : {}}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        style={{
                          padding: '14px 16px', borderRadius: 14,
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.05)',
                        }}
                      >
                        <div style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          marginBottom: 8,
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: `hsl(${(i * 60 + 20) % 360}, 60%, 45%)`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 12, fontWeight: 700, color: '#fff',
                            }}>
                              {voice.name.charAt(0)}
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
                              {voice.name}
                            </span>
                          </div>
                          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                            {voice.time}
                          </span>
                        </div>
                        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, margin: 0 }}>
                          "{voice.contribution}"
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
