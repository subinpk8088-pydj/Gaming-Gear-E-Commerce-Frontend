import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FeaturedRig.css'

const specs = [
  { label: 'Monitor',    value: 'ASUS ROG Swift 27" 360Hz',  icon: '🖥' },
  { label: 'Keyboard',   value: 'Wooting 60HE — Analog',     icon: '⌨️' },
  { label: 'Mouse',      value: 'Razer DeathAdder V3 Pro',   icon: '🖱' },
  { label: 'Headset',    value: 'SteelSeries Arctis Nova Pro',icon: '🎧' },
  { label: 'Chair',      value: 'SecretLab TITAN Evo 2025',  icon: '💺' },
  { label: 'Mousepad',   value: 'Artisan Zero MID XL',       icon: '🟫' },
]

const tags = ['FPS', 'Competitive', 'Streaming', 'Budget Pick', '4K']

export default function FeaturedRig() {
  const [activeTag, setActiveTag] = useState('FPS')
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="rig-section" id="featured">
      <div className="rig-inner">
        {/* LEFT */}
        <motion.div
          className="rig-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <p className="section-label">Rig of the Month — July 2025</p>
          <h2 className="section-title">The <em>Phantom</em><br />Pro Build</h2>
          <div className="divider" />

          {/* Tags */}
          <div className="rig-tags">
            {tags.map(t => (
              <motion.button
                key={t}
                className={`rig-tag ${activeTag === t ? 'active' : ''}`}
                onClick={() => setActiveTag(t)}
                whileTap={{ scale: 0.93 }}
              >
                {t}
              </motion.button>
            ))}
          </div>

          <p className="rig-desc">
            Hand-picked by our pro team for maximum performance in competitive FPS.
            Every component tested for latency, comfort, and tournament compliance.
            Used by 3 players at the 2025 ProRig Invitational.
          </p>

          <div className="rig-price-row">
            <div>
              <span className="rig-price">₹1,84,999</span>
              <span className="rig-original">₹2,10,000</span>
              <span className="rig-save">Save 12%</span>
            </div>
            <motion.button
              className="btn-primary"
              whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              Buy Full Rig
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT — SPECS */}
        <motion.div
          className="rig-right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <div className="rig-img-box">
            <img src="https://picsum.photos/seed/gaming-setup/700/420" alt="Featured Rig" />
            <div className="rig-img-overlay">
              <span>The Phantom Pro Build</span>
            </div>
          </div>

          <div className="specs-list">
            {specs.map((s, i) => (
              <motion.div
                key={s.label}
                className="spec-row"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
              >
                <span className="spec-icon">{s.icon}</span>
                <div>
                  <span className="spec-label">{s.label}</span>
                  <span className="spec-value">{s.value}</span>
                </div>
                <motion.button
                  className="spec-add"
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  +
                </motion.button>
              </motion.div>
            ))}
          </div>

          <motion.button
            className="share-btn"
            onClick={handleCopy}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={copied ? 'copied' : 'share'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
              >
                {copied ? '✓ Link Copied!' : '🔗 Share this Build'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
