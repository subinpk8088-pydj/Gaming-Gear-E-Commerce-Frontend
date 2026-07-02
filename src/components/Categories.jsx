import { motion } from 'framer-motion'
import './Categories.css'

const cats = [
  { emoji: '🖥',  name: 'Monitors',      count: 48, tag: 'Up to 360Hz',    hot: true  },
  { emoji: '⌨️',  name: 'Keyboards',     count: 63, tag: 'Mech & Linear',  hot: false },
  { emoji: '🖱',  name: 'Mice',          count: 41, tag: 'Up to 36K DPI',  hot: true  },
  { emoji: '🎧',  name: 'Headsets',      count: 29, tag: '7.1 Surround',   hot: false },
  { emoji: '💺',  name: 'Chairs',        count: 18, tag: 'Ergonomic',      hot: false },
  { emoji: '💡',  name: 'RGB Lighting',  count: 37, tag: 'Smart Control',  hot: false },
  { emoji: '📡',  name: 'Capture Cards', count: 15, tag: '4K Ready',       hot: false },
  { emoji: '🕹',  name: 'Controllers',   count: 22, tag: 'Multi-platform', hot: true  },
]

export default function Categories() {
  return (
    <section className="cat-section" id="categories">
      <div className="cat-header">
        <div>
          <p className="section-label">Shop by Category</p>
          <h2 className="section-title">Find Your <em>Gear</em></h2>
        </div>
        <motion.button
          className="btn-outline view-all"
          whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          View All Products →
        </motion.button>
      </div>
      <div className="cat-grid">
        {cats.map((c, i) => (
          <motion.div
            key={c.name}
            className="cat-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            whileHover={{ y: -6, borderColor: 'var(--orange)' }}
            whileTap={{ scale: 0.97 }}
          >
            {c.hot && <div className="hot-badge">🔥 Hot</div>}
            <div className="cat-emoji">{c.emoji}</div>
            <h3>{c.name}</h3>
            <p className="cat-tag">{c.tag}</p>
            <span className="cat-count">{c.count} products</span>
            <div className="cat-arrow">→</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
