import Image from 'next/image';
import styles from './page.module.css';
import { siteContent } from '@/lib/siteContent';

export const metadata = {
  title: 'About Us | T P Katruwar',
  description: 'Three generations of legacy in Cotton Ginning and Pressing located in Manwath, Maharashtra.',
};

export default function About() {
  const { gen1, gen2, gen3 } = siteContent.about.generations;
  const generations = [gen1, gen2, gen3];

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1>About Us</h1>
          <p>A Legacy of Excellence in Cotton Processing</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Our Story</h2>
              <p>
                T P Katruwar Ginning & Pressing Factory stands as a symbol of trust, quality, and industrial advancement in Manwath, Maharashtra. With decades of profound experience in the cotton industry, we have continually adapted to modern needs while preserving our core values.
              </p>
              <br/>
              <p>
                As a family-owned enterprise now in its third generation, our journey has been driven by a commitment to premium cotton quality, dedicated service to the textile sector, and an unwavering focus on client satisfaction.
              </p>
            </div>
            <div className={styles.aboutImageWrapper}>
              <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '300px' }}>
                <Image
                  src={siteContent.about.image}
                  alt="Heritage of Quality"
                  fill
                  style={{ objectFit: 'cover', borderRadius: '8px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <h2 className="section-title">The Generations</h2>
          <p className="section-subtitle">Tracing our growth from a local enterprise to a modernized industrial facility.</p>
          
          <div className={styles.timeline}>
            {generations.map((gen, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}>{index + 1}</div>
                <div className={styles.timelineContent}>
                  <h3>{gen.title}</h3>
                  <p>{gen.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
