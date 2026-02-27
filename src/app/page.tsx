import Link from 'next/link';
import styles from './page.module.css';
import { siteContent } from '@/lib/siteContent';
import HeroSlider from '@/components/HeroSlider';

export default function Home() {
  const { hero, services } = siteContent.home;

  return (
    <>
      <HeroSlider slides={hero.slides} heading={hero.heading} subheading={hero.subheading} />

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
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
