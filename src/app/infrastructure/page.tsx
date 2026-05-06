import { sanityFetch } from '@/lib/sanity';
import styles from './page.module.css';

export const metadata = {
  title: 'Infrastructure & Gallery | T P Katruwar',
  description: 'Explore our state-of-the-art machinery, storage capacity, and visual gallery.',
};

export default async function Infrastructure() {
  const content: any = await sanityFetch({ query: 'infrastructure' });
  const gallery = content?.gallery || {};
  // Convert object values to an array for simple mapping
  const galleryImages = (Object.values(gallery) as string[]).filter(img => typeof img === "string" && img !== "");

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1>Infrastructure & Gallery</h1>
          <p>Equipped for Scale and Quality</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>⚙️</div>
              <h3 className={styles.infoTitle}>Advanced Machinery</h3>
              <p className={styles.infoDesc}>
                Our ginning and pressing facility uses cutting-edge automation and heavy-duty machinery to process raw cotton efficiently while minimizing damage to the fibers, ensuring high throughput without compromising on quality.
              </p>
            </div>
            
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>🏭</div>
              <h3 className={styles.infoTitle}>Massive Storage Capacity</h3>
              <p className={styles.infoDesc}>
                We boast large, secure, and weather-proof warehousing capabilities. This allows us to hold significant volumes of raw cotton and finished bales, safeguarding them from contamination and moisture.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Visual Gallery</h2>
          <p className="section-subtitle">A glimpse into our facilities and operations.</p>
          
          {galleryImages.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-dark-gray)' }}>No images available currently.</p>
          ) : (
            <div className={styles.galleryGrid}>
              {galleryImages.map((src, idx) => (
                <div key={idx} className={styles.galleryItem}>
                  <img src={src} alt={`Gallery Image $\\{idx + 1\\}`} className={styles.galleryImage} loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
