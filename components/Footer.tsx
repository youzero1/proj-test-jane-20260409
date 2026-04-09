import styles from './Footer.module.css';

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API Docs'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Community', 'Support', 'Status', 'Integrations'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}>N</span>
              <span className="gradient-text" style={{ fontSize: '22px', fontWeight: '800' }}>Nexus</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one platform for modern teams. Streamline workflows, collaborate in real-time, and ship faster.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter">𝕏</a>
              <a href="#" className={styles.social} aria-label="LinkedIn">in</a>
              <a href="#" className={styles.social} aria-label="GitHub">⌨</a>
              <a href="#" className={styles.social} aria-label="YouTube">▶</a>
            </div>
          </div>
          <div className={styles.links}>
            {footerLinks.map((col, index) => (
              <div key={index} className={styles.col}>
                <h4 className={styles.colTitle}>{col.title}</h4>
                <ul>
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className={styles.link}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>&copy; {new Date().getFullYear()} Nexus Technologies, Inc. All rights reserved.</p>
          <p className={styles.madeWith}>Made with ❤️ for teams everywhere</p>
        </div>
      </div>
    </footer>
  );
}
