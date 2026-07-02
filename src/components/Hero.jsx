import { motion } from 'framer-motion'
import './Hero.css'

const fade = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }
})

const ticker = ['🖥 Monitors', '⌨️ Keyboards', '🖱 Mice', '🎧 Headsets', '💺 Chairs', '🕹 Controllers', '💡 RGB Lighting', '📡 Capture Cards']

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      {/* Grid background */}
      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="hero-inner">
        <motion.div className="hero-badge" {...fade(0.1)}>
          <span className="badge-dot" />
          Tournament-Grade Gear · Ships Across India
        </motion.div>

        <motion.h1 {...fade(0.25)}>
          BUILD YOUR<br />
          <span className="hero-highlight">WINNING</span><br />
          <em>RIG.</em>
        </motion.h1>

        <motion.p className="hero-sub" {...fade(0.45)}>
          Professional gaming peripherals trusted by 200+ esports athletes.
          Every product tested, benchmarked, and approved by our pro team.
        </motion.p>

        <motion.div className="hero-btns" {...fade(0.6)}>
          <motion.button className="btn-primary" onClick={() => scrollTo('categories')}
            whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            Shop All Gear
          </motion.button>
          <motion.button className="btn-outline" onClick={() => scrollTo('featured')}
            whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            Rig of the Month
          </motion.button>
        </motion.div>

        <motion.div className="hero-stats" {...fade(0.75)}>
          {[['200+', 'Pro Athletes'], ['50+', 'Brands'], ['48hr', 'Delivery'], ['4.9★', 'Rating']].map(([v, l]) => (
            <div key={l} className="hero-stat">
              <strong>{v}</strong>
              <span>{l}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((item, i) => (
            <span key={i} className="ticker-item">
              {item} <span className="ticker-sep">▸</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
