import { motion } from 'framer-motion'
import './Footer.css'

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">PRO<span>RIG</span></span>
          <p>Tournament-grade gaming gear, curated and tested by esports athletes. Ships across India in 48 hours.</p>
          <div className="footer-socials">
            {['tw', 'yt', 'ig', 'dc'].map(s => (
              <motion.a key={s} href="#" aria-label={s}
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.12, backgroundColor: 'var(--orange)', borderColor: 'var(--orange)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >{s}</motion.a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {['Monitors','Keyboards','Mice','Headsets','Chairs','RGB Lighting'].map(p => (
              <li key={p}><a href="#">{p}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            {[['categories','Shop All'],['featured','Featured Rig'],['why','Why ProRig'],['streamers','Partners']].map(([id, label]) => (
              <li key={id}><button onClick={() => scrollTo(id)}>{label}</button></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">+91 98470 11200</a></li>
            <li><a href="#">gear@prorig.in</a></li>
            <li><a href="#">Warranty Claims</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
          <div className="footer-badge">
            <span>🔒</span>
            <span>Secure Checkout · Razorpay</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ProRig. All rights reserved. Built by <strong>VertexFlow Digital Solutions</strong>.</p>
        <p className="footer-right">🏆 Trusted by 200+ Pro Athletes</p>
      </div>
    </footer>
  )
}
