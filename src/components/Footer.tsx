import Link from 'next/link';
import styles from './Footer.module.css';
import { siteContent } from '@/lib/siteContent';

export default function Footer() {
  const developerName = 'Akshay Muley';
  const developerContact = '8788412454';
  const { phone, emails } = siteContent.contact;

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
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className={styles.footerCol}>
          <h4 className={styles.footerTitle}>Contact Us</h4>
          <ul className={styles.footerContact}>
            <li>Manwath, Maharashtra, India</li>
            <li>{emails[0]}</li>
            <li>{phone}</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} T P Katruwar Ginning & Pressing Factory. All rights reserved.</p>
          <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
            <p>Developed by {developerName}</p>
            <p>Contact: {developerContact}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
