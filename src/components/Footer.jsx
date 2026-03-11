import { motion } from 'framer-motion'

const footerLinks = {
  'Our Mission': ['About', 'Impact', 'Partners', 'Reports'],
  'Get Involved': ['Donate', 'Volunteer', 'Events', 'Fundraise'],
  'Resources': ['Research', 'Data', 'Blog', 'Media Kit'],
  'Connect': ['Contact', 'Newsletter', 'Careers', 'Press'],
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#0f172a' }}>
      <div className="section-container" style={{ paddingTop: 64, paddingBottom: 64 }}>
        {/* main grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 40,
          marginBottom: 48,
        }}>
          {/* brand col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: 'linear-gradient(135deg, #f97316, #fbbf24)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>EP</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>EndPoverty</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              A global initiative to eliminate extreme poverty through collective action, innovation, and sustainable development.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {['X', 'In', 'Fb', 'Ig'].map((label, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    width: 36, height: 36, borderRadius: 12,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <div key={i}>
              <h4 style={{
                fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)',
                textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16,
              }}>
                {category}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map((link, j) => (
                  <li key={j} style={{ marginBottom: 12 }}>
                    <a href="#" style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14, textDecoration: 'none' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: 32,
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center',
          gap: 16, fontSize: 12, color: 'rgba(255,255,255,0.25)',
        }}>
          <p>© 2026 EndPoverty. All rights reserved.</p>
          <p>Built with purpose. Inspired by <span style={{ color: 'rgba(249,115,22,0.6)' }}>UN SDG #1</span>.</p>
        </div>
      </div>
    </footer>
  )
}
