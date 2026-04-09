import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgOrbs}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.orb3}></div>
      </div>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            New: AI-powered automation is here
          </div>
          <h1 className={styles.headline}>
            The Future of
            <br />
            <span className="gradient-text">Team Productivity</span>
          </h1>
          <p className={styles.subheadline}>
            Streamline your workflow, supercharge collaboration, and scale your business
            with Nexus — the all-in-one platform built for modern teams.
          </p>
          <div className={styles.actions}>
            <a href="#pricing" className="btn btn-primary">
              Start Free Trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#how-it-works" className="btn btn-secondary">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 6.5L13.5 10L8 13.5V6.5Z" fill="currentColor" />
              </svg>
              Watch Demo
            </a>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50K+</span>
              <span className={styles.statLabel}>Active Teams</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>99.9%</span>
              <span className={styles.statLabel}>Uptime SLA</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>4.9★</span>
              <span className={styles.statLabel}>User Rating</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.dashboardCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardDots}>
                <span></span><span></span><span></span>
              </div>
              <span className={styles.cardTitle}>Project Dashboard</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.progressSection}>
                <div className={styles.progressItem}>
                  <span>Design System</span>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: '85%' }}></div>
                  </div>
                  <span>85%</span>
                </div>
                <div className={styles.progressItem}>
                  <span>API Integration</span>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: '62%' }}></div>
                  </div>
                  <span>62%</span>
                </div>
                <div className={styles.progressItem}>
                  <span>User Testing</span>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: '45%' }}></div>
                  </div>
                  <span>45%</span>
                </div>
              </div>
              <div className={styles.taskList}>
                <div className={`${styles.task} ${styles.taskDone}`}>
                  <span className={styles.taskCheck}>✓</span>
                  <span>Set up CI/CD pipeline</span>
                </div>
                <div className={`${styles.task} ${styles.taskDone}`}>
                  <span className={styles.taskCheck}>✓</span>
                  <span>Design mockups approved</span>
                </div>
                <div className={styles.task}>
                  <span className={styles.taskCircle}></span>
                  <span>Launch beta version</span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.floatCard1}>
            <span>🚀</span>
            <div>
              <p className={styles.floatTitle}>Sprint Velocity</p>
              <p className={styles.floatValue}>+34% this week</p>
            </div>
          </div>
          <div className={styles.floatCard2}>
            <span>👥</span>
            <div>
              <p className={styles.floatTitle}>Team Online</p>
              <p className={styles.floatValue}>12 members active</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
