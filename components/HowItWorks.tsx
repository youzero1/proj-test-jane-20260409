import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description: 'Set up your team workspace in under 2 minutes. Invite your team members and define your first project.',
    color: '#6c63ff',
  },
  {
    number: '02',
    title: 'Connect your tools',
    description: 'Integrate with the tools you already use. Nexus brings everything into one unified workspace.',
    color: '#a855f7',
  },
  {
    number: '03',
    title: 'Collaborate in real-time',
    description: 'Work together with your team in real-time. Assign tasks, track progress, and ship faster.',
    color: '#ec4899',
  },
  {
    number: '04',
    title: 'Measure and improve',
    description: 'Use powerful analytics to understand performance and continuously improve your team workflow.',
    color: '#f59e0b',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>HOW IT WORKS</p>
        <h2 className="section-title">
          Up and running in <span className="gradient-text">minutes</span>
        </h2>
        <p className="section-subtitle">
          Getting started is easy. No complex setup, no IT department required.
        </p>
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNumber} style={{ color: step.color, borderColor: `${step.color}33`, background: `${step.color}0d` }}>
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className={styles.connector}></div>
                )}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
