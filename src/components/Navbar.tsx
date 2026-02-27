import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoDark}>T P </span>
          <span className={styles.logoGreen}>Katruwar</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="/" className={styles.link}>Home</Link>
          <Link href="/about" className={styles.link}>About</Link>
          <Link href="/services" className={styles.link}>Services</Link>
          <Link href="/infrastructure" className={styles.link}>Infrastructure</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
        </div>
        <div className={styles.navAction}>
          <Link href="/contact" className="btn-primary">Get a Quote</Link>
        </div>
      </div>
    </nav>
  );
}
