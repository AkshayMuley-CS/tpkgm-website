import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { sanityFetch } from '@/lib/sanity';

export const metadata = {
  title: 'Services | T P Katruwar',
  description: 'Premium Cotton Ginning, Pressing & Baling, and Procurement Services.',
};

export default async function Services() {
  const content: any = await sanityFetch({ query: 'services' });
  const products: any[] = await sanityFetch({ query: 'products' });
  const { ginning, pressing, procurement } = content;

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
              <p className={styles.serviceDesc}>{ginning?.description}</p>
              <ul className={styles.featureList}>
                <li>High-efficiency separation</li>
                <li>Fiber quality preservation</li>
                <li>Minimal trash content</li>
              </ul>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('${ginning?.image}')` }} />
          </div>

          <div className={`${styles.serviceRow} ${styles.serviceRowReverse}`}>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Cotton Pressing & Baling</h2>
              <p className={styles.serviceDesc}>{pressing?.description}</p>
              <ul className={styles.featureList}>
                <li>High-density standardized bales</li>
                <li>Contamination-free packaging</li>
                <li>Logistics optimized</li>
              </ul>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('${pressing?.image}')` }} />
          </div>

          <div className={styles.serviceRow}>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Procurement & Bulk Supply</h2>
              <p className={styles.serviceDesc}>{procurement?.description}</p>
              <ul className={styles.featureList}>
                <li>Direct sourcing network</li>
                <li>Consistent volume supply</li>
                <li>Quality assured dispatch</li>
              </ul>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn-primary">Inquire for Bulk Order</Link>
              </div>
            </div>
            <div className={styles.serviceImage} style={{ backgroundImage: `url('${procurement?.image}')` }} />
          </div>

        </div>
      </section>

      {/* Products Section */}
      {products && products.length > 0 && (
        <section className="section bg-light">
          <div className="container">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">Premium agricultural products ready for dispatch.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
              {products.map((product, index) => (
                <div key={index} style={{ backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                    {product.image ? (
                      <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <span>No Image</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{product.name}</h3>
                    <p style={{ color: 'var(--color-dark-gray)' }}>{product.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
