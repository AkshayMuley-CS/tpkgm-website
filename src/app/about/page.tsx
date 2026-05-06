import styles from './page.module.css';
import { sanityFetch } from '@/lib/sanity';

export const metadata = {
  title: 'About Us | T P Katruwar',
  description: 'Three generations of legacy in Cotton Ginning and Pressing located in Manwath, Maharashtra.',
};

export default async function About() {
  const content: any = await sanityFetch({ query: 'about' });
  const { gen1, gen2, gen3 } = content?.generations || {};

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
              <div className={styles.imagePlaceholder}>
                <span style={{color: 'var(--color-white)', fontSize: '1.25rem', opacity: 0.8}}>Heritage of Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <h2 className="section-title">The Three Generations</h2>
          <p className="section-subtitle">Tracing our growth from a local enterprise to a modernized industrial facility.</p>
          
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}>1</div>
              <div className={styles.timelineContent}>
                <h3>{gen1?.title}</h3>
                <p>{gen1?.text}</p>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}>2</div>
              <div className={styles.timelineContent}>
                <h3>{gen2?.title}</h3>
                <p>{gen2?.text}</p>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}>3</div>
              <div className={styles.timelineContent}>
                <h3>{gen3?.title}</h3>
                <p>{gen3?.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
