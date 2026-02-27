import Link from 'next/link';
import styles from './page.module.css';
import { siteContent } from '@/lib/siteContent';

export const metadata = {
  title: 'Services | T P Katruwar',
  description: 'Premium Cotton Ginning, Pressing & Baling, and Procurement Services.',
};

export default function Services() {
  const { ginning, pressing, procurement } = siteContent.servicesPage;

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1>Our Services</h1>
          <p>End-to-end Cotton Processing Solutions</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          
          <div className={styles.serviceRow}>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Cotton Ginning</h2>
              <p className={styles.serviceDesc}>{ginning.description}</p>
              <ul className={styles.featureList}>
                <li>High-efficiency separation</li>
                <li>Fiber quality preservation</li>
                <li>Minimal trash content</li>
              </ul>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('$\\{ginning.image\\}')` }} />
          </div>

          <div className={`${styles.serviceRow} ${styles.serviceRowReverse}`}>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Cotton Pressing & Baling</h2>
              <p className={styles.serviceDesc}>{pressing.description}</p>
              <ul className={styles.featureList}>
                <li>High-density standardized bales</li>
                <li>Contamination-free packaging</li>
                <li>Logistics optimized</li>
              </ul>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('$\\{pressing.image\\}')` }} />
          </div>

          <div className={styles.serviceRow}>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Procurement & Bulk Supply</h2>
              <p className={styles.serviceDesc}>{procurement.description}</p>
              <ul className={styles.featureList}>
                <li>Direct sourcing network</li>
                <li>Consistent volume supply</li>
                <li>Quality assured dispatch</li>
              </ul>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn-primary">Inquire for Bulk Order</Link>
              </div>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('$\\{procurement.image\\}')` }} />
          </div>

        </div>
      </section>
    </>
  );
}
