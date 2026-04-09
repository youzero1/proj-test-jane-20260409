'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.inner}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoIcon}>N</span>
            <span className="gradient-text">Nexus</span>
          </a>

          <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
            <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
            <li><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a></li>
            <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a></li>
            <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
          </ul>

          <div className={styles.navActions}>
            <a href="#" className={`${styles.signIn}`}>Sign In</a>
            <a href="#pricing" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '14px' }}>Get Started</a>
          </div>

          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`}></span>
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
