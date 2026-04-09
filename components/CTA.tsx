import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.bgGlow}></div>
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>
            Ready to transform
            <br />
            <span className="gradient-text">how your team works?</span>
          </h2>
          <p className={styles.subtitle}>
            Join 50,000+ teams already using Nexus. Start your 14-day free trial — no credit card required.
          </p>
          <div className={styles.actions}>
            <a href="#pricing" className="btn btn-primary" style={{ fontSize: '18px', padding: '16px 40px' }}>
              Start Free Trial
            </a>
            <a href="#" className="btn btn-secondary" style={{ fontSize: '18px', padding: '16px 40px' }}>
              Schedule a Demo
            </a>
          </div>
          <p className={styles.note}>✓ No credit card required &nbsp; ✓ 14-day free trial &nbsp; ✓ Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
