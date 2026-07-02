import { motion } from "framer-motion";
import "./WhyProRig.css";

const reasons = [
  {
    icon: "🏆",
    title: "Pro Tested",
    desc: "Every product is tested and approved by our 12-member esports athlete panel before it hits the store.",
  },
  {
    icon: "⚡",
    title: "48hr Delivery",
    desc: "Express shipping across India. Orders placed before 4PM ship the same day from our Kochi warehouse.",
  },
  {
    icon: "🔧",
    title: "2-Year Warranty",
    desc: "All products carry a minimum 2-year warranty. We handle the claim, not the manufacturer.",
  },
  {
    icon: "💬",
    title: "Expert Support",
    desc: "24/7 support from actual gamers who know the gear. No bots, no scripts, just real help.",
  },
  {
    icon: "💰",
    title: "Price Match",
    desc: "Found it cheaper anywhere in India? We match it, no questions asked.",
  },
  {
    icon: "🔄",
    title: "15-Day Returns",
    desc: "Don't love it? Return it within 15 days. No restocking fee, full refund. That simple.",
  },
];

const numbers = [
  { val: "50K+", label: "Orders Shipped" },
  { val: "200+", label: "Pro Athletes" },
  { val: "4.9", label: "Avg Rating" },
  { val: "12", label: "Tournament Partners" },
];

export default function WhyProRig() {
  return (
    <section className="why-section" id="why">
      <div className="why-numbers">
        {numbers.map((n, i) => (
          <motion.div
            key={n.label}
            className="why-number"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <strong>{n.val}</strong>
            <span>{n.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="why-inner">
        <div className="why-header">
          <p className="section-label">Why ProRig</p>

          <h2 className="section-title">
            Gear Built for
            <br />
            <em>Winners</em>
          </h2>

          <div className="divider" />

          <p className="why-desc">
            We're not a general electronics store. We're a team of gamers who
            got tired of buying gear that looked good on paper but failed
            in-game. Everything we sell, we've used.
          </p>

          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
            onClick={() =>
              document
                .getElementById("categories")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop the Store
          </motion.button>
        </div>

        <div className="reasons-grid">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className="reason-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{
                borderColor: "var(--orange)",
                y: -4,
              }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="reason-icon">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}