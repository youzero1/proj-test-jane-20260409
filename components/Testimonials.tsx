import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "Nexus completely transformed how our team operates. We shipped 3x faster last quarter and our team loves using it every day.",
    name: "Sarah Chen",
    role: "CTO at Acme Corp",
    avatar: "SC",
    color: "#6c63ff",
  },
  {
    quote: "The AI automation features alone saved us 15 hours per week. It's like having an extra team member who never sleeps.",
    name: "Marcus Williams",
    role: "Engineering Lead at TechFlow",
    avatar: "MW",
    color: "#a855f7",
  },
  {
    quote: "Switching from our old stack to Nexus was the best decision we made this year. The integrations are seamless.",
    name: "Elena Rodriguez",
    role: "Product Manager at Nova Labs",
    avatar: "ER",
    color: "#ec4899",
  },
  {
    quote: "The analytics dashboard gives us visibility we never had before. Now we make data-driven decisions effortlessly.",
    name: "David Kim",
    role: "VP of Operations at ScaleUp",
    avatar: "DK",
    color: "#10b981",
  },
  {
    quote: "Security was our #1 concern. Nexus's enterprise-grade security gave us the confidence to migrate our entire workflow.",
    name: "Priya Patel",
    role: "Security Lead at FinTrust",
    avatar: "PP",
    color: "#f59e0b",
  },
  {
    quote: "Our team adoption was instant. The UX is so intuitive that we had zero training sessions. Everyone just got it.",
    name: "James O'Brien",
    role: "Head of Product at Startup HQ",
    avatar: "JO",
    color: "#3b82f6",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>TESTIMONIALS</p>
        <h2 className="section-title">
          Loved by <span className="gradient-text">50,000+ teams</span>
        </h2>
        <p className="section-subtitle">
          Don't take our word for it — hear from the teams who transformed their work with Nexus.
        </p>
        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.stars}>
                {'★★★★★'}
              </div>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}>
                  {t.avatar}
                </div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
