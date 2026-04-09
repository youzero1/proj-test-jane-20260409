import styles from './Features.module.css';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Blazing performance with sub-second response times. Your team stays in flow, always.',
    color: '#f59e0b',
  },
  {
    icon: '🤝',
    title: 'Real-time Collaboration',
    description: 'Work together seamlessly with live cursors, instant updates, and conflict-free merging.',
    color: '#6c63ff',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description: 'Let AI handle repetitive tasks, suggest improvements, and surface insights automatically.',
    color: '#a855f7',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular access controls.',
    color: '#10b981',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Deep insights into team performance, project health, and business metrics in real time.',
    color: '#ec4899',
  },
  {
    icon: '🔗',
    title: '200+ Integrations',
    description: 'Connect with Slack, GitHub, Figma, Jira, and 200+ other tools your team already loves.',
    color: '#3b82f6',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className="container">
        <p className={styles.eyebrow}>EVERYTHING YOU NEED</p>
        <h2 className="section-title">
          Built for teams that <span className="gradient-text">move fast</span>
        </h2>
        <p className="section-subtitle">
          Every feature designed to eliminate friction and amplify what your team does best.
        </p>
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrap} style={{ background: `${feature.color}1a`, border: `1px solid ${feature.color}33` }}>
                <span className={styles.icon}>{feature.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
