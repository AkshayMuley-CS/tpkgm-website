import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import HeroSlider from '@/components/HeroSlider';
import { sanityFetch } from '@/lib/sanity';

export default async function Home() {
  // Use the placeholder sanity fetch instead of static imports
  const content: any = await sanityFetch({ query: 'home' });
  const products: any[] = await sanityFetch({ query: 'products' });
  
  const { hero, services } = content;

  return (
    <>
      <HeroSlider slides={hero?.slides || []} heading={hero?.heading} subheading={hero?.subheading} />

      <section className={`section ${styles.statsSection}`}>
        <div className={`container ${styles.statsGrid}`}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>3+</div>
            <div className={styles.statLabel}>Generations of Experience</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>Premium</div>
            <div className={styles.statLabel}>Cotton Quality</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>Client Satisfaction</div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            We provide state-of-the-art facilities for cotton processing, ensuring the best quality output for our clients.
          </p>
          
          <div className={styles.servicesGrid}>
            {services?.map((service: any, index: number) => (
              <div key={index} className={styles.serviceCard}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section added to Home */}
      {products && products.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">
              Sourced globally, delivered locally.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
              {products.map((product, index) => (
                <div key={index} style={{ backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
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

      <section className={`section ${styles.whyChooseUs}`}>
        <div className={`container ${styles.whyGrid}`}>
          <div className={styles.whyContent}>
            <h2 className="section-title" style={{ textAlign: 'left', color: 'var(--color-white)' }}>Why Choose Us?</h2>
            <ul className={styles.whyList}>
              <li>
                <strong>Modern Machinery</strong>
                <p>Equipped with the latest processing technology for maximum efficiency and quality.</p>
              </li>
              <li>
                <strong>Strategic Location</strong>
                <p>Located in Manwath, a prominent cotton hub in Maharashtra.</p>
              </li>
              <li>
                <strong>Legacy of Trust</strong>
                <p>Three generations of expertise in the cotton industry.</p>
              </li>
            </ul>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
               <a href="https://wa.me/YOUR_PHONE_NUMBER" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}>
                 WhatsApp Us
               </a>
               <Link href="/contact" className="btn-outline" style={{ borderColor: 'white', color: 'white' }}>Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
