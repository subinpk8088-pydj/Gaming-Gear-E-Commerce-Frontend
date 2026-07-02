import { motion } from 'framer-motion'
import './Streamers.css'

const streamers = [
  { name: 'ShadowX',    handle: '@shadowx_gg',     game: 'Valorant',    followers: '2.1M', img: 'streamer1', quote: "ProRig's gear is the only reason I don't blame my peripherals anymore.", verified: true  },
  { name: 'NightOwl',   handle: '@nightowl_pro',   game: 'CSGO',        followers: '890K', img: 'streamer2', quote: "Switched to the Phantom build in January. Went from Silver to Diamond in 6 weeks.", verified: true  },
  { name: 'BladeStorm', handle: '@bladestorm_yt',  game: 'Apex Legends', followers: '1.4M', img: 'streamer3', quote: "The setup they curated for me hits different. My viewers notice it every stream.", verified: false },
  { name: 'QueenPin',   handle: '@queenpin_live',  game: 'Fortnite',    followers: '3.2M', img: 'streamer4', quote: "ProRig doesn't sell products. They sell setups. That's the difference.", verified: true  },
]

export default function Streamers() {
  return (
    <section className="streamers-section" id="streamers">
      {/* Orange banner top */}
      <div className="streamers-banner">
        <p className="section-label" style={{ color: 'rgba(255,255,255,0.5)' }}>Partner Program</p>
        <h2 className="section-title" style={{ color: 'var(--white)' }}>
          Trusted by <em style={{ color: 'var(--black)', background: 'var(--white)', padding: '0 6px' }}>Pros</em>
        </h2>
        <p className="streamers-sub">
          200+ streamers and esports athletes run ProRig setups. These are their words, not ours.
        </p>
      </div>

      <div className="streamers-grid">
        {streamers.map((s, i) => (
          <motion.div
            key={s.name}
            className="streamer-card"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6, borderColor: 'var(--orange)' }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="streamer-top">
              <img
                src={`https://picsum.photos/seed/${s.img}/80/80`}
                alt={s.name}
                className="streamer-avatar"
              />
              <div>
                <div className="streamer-name">
                  {s.name}
                  {s.verified && <span className="verified">✓</span>}
                </div>
                <div className="streamer-handle">{s.handle}</div>
                <div className="streamer-meta">
                  <span className="streamer-game">{s.game}</span>
                  <span className="streamer-followers">{s.followers} followers</span>
                </div>
              </div>
            </div>
            <p className="streamer-quote">"{s.quote}"</p>
            <motion.button
              className="streamer-btn"
              whileTap={{ scale: 0.94 }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              View Their Setup →
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* CTA Strip */}
      <motion.div
        className="partner-strip"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h3>Are you a streamer or esports athlete?</h3>
          <p>Join the ProRig Partner Program — gear discounts, affiliate earnings, and co-marketing.</p>
        </div>
        <motion.button
          className="btn-primary"
          whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          Apply to Partner
        </motion.button>
      </motion.div>
    </section>
  )
}
