import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerCol}>
          <h3 className={styles.footerLogo}>T P Katruwar</h3>
          <p className={styles.footerDesc}>
            Premium Cotton Ginning & Pressing factory located in Manwath, Maharashtra. Continuing a three-generation legacy of excellence.
          </p>
        </div>
        <div className={styles.footerCol}>
          <h4 className={styles.footerTitle}>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/infrastructure">Infrastructure</Link></li>
          </ul>
        </div>
        <div className={styles.footerCol}>
          <h4 className={styles.footerTitle}>Contact Us</h4>
          <ul className={styles.footerContact}>
            <li>Manwath, Maharashtra, India</li>
            <li>info@tpkatruwar.com</li>
            <li>+91 XXXXX XXXXX</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} T P Katruwar Ginning & Pressing Factory. All rights reserved.</p>
          <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
            <p>Developed by Akshay Muley</p>
            <p>Contact: 8788412454</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
