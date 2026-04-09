'use client';

import { useState } from 'react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for small teams getting started.',
    color: '#6c757d',
    features: [
      'Up to 5 team members',
      '3 active projects',
      '5GB storage',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: 'For growing teams that need more power.',
    color: '#6c63ff',
    features: [
      'Up to 25 team members',
      'Unlimited projects',
      '50GB storage',
      'Advanced analytics',
      'Priority support',
      'AI automation (100 runs/mo)',
      '50+ integrations',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'For large organizations with custom needs.',
    color: '#a855f7',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      'Unlimited storage',
      'Custom analytics & reports',
      'Dedicated support',
      'Unlimited AI automation',
      '200+ integrations',
      'SSO & advanced security',
      'Custom contracts',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>PRICING</p>
        <h2 className="section-title">
          Simple, <span className="gradient-text">transparent pricing</span>
        </h2>
        <p className="section-subtitle">
          No hidden fees. No surprises. Start free and scale as you grow.
        </p>

        <div className={styles.toggle}>
          <span className={!yearly ? styles.toggleActive : styles.toggleInactive}>Monthly</span>
          <button
            className={`${styles.toggleBtn} ${yearly ? styles.toggleBtnOn : ''}`}
            onClick={() => setYearly(!yearly)}
            aria-label="Toggle billing period"
          >
            <span className={styles.toggleThumb}></span>
          </button>
          <span className={yearly ? styles.toggleActive : styles.toggleInactive}>
            Yearly
            <span className={styles.saveBadge}>Save 20%</span>
          </span>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.planName} style={{ color: plan.color }}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.dollar}>$</span>
                <span className={styles.price}>
                  {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={styles.period}>/mo</span>
              </div>
              {plan.monthlyPrice === 0 && <p className={styles.freeLabel}>Free forever</p>}
              {plan.monthlyPrice > 0 && yearly && (
                <p className={styles.billedAnnually}>Billed annually</p>
              )}
              <p className={styles.planDesc}>{plan.description}</p>
              <hr className={styles.divider} />
              <ul className={styles.features}>
                {plan.features.map((f, i) => (
                  <li key={i} className={styles.feature}>
                    <span className={styles.checkIcon} style={{ color: plan.color }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`btn ${plan.popular ? 'btn-primary' : styles.btnOutline}`}
                style={plan.popular ? {} : { borderColor: `${plan.color}66`, color: plan.color }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
