import ContactForm from '@/components/ContactForm';
import styles from './page.module.css';
import { sanityFetch } from '@/lib/sanity';

export const metadata = {
  title: 'Contact Us | T P Katruwar',
  description: 'Get in touch with T P Katruwar Ginning & Pressing for inquiries and bulk orders.',
};

export default async function Contact() {
  const content: any = await sanityFetch({ query: 'contact' });

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <h1>Contact Us</h1>
          <p>We are here to help and answer any questions you might have.</p>
        </div>
      </div>

      <section className="section">
        <div className={`container ${styles.contactGrid}`}>
          
          <div className={styles.contactInfo}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.sectionDesc}>
              Whether you are looking for premium cotton bales or require bulk processing services, reach out to us today.
            </p>

            <div className={styles.infoItems}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📍</div>
                <div>
                  <strong>Location</strong>
                  <p>{content?.address?.split('\n').map((line: string, i: number) => <span key={i}>{line}<br/></span>)}</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📞</div>
                <div>
                  <strong>Phone / WhatsApp</strong>
                  <p>{content?.phone}</p>
                  <a 
                    href="https://wa.me/91XXXXXXXXXX" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.waLink}
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>✉️</div>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href={`mailto:${content?.email}`} className={styles.emailLink}>
                      {content?.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactFormWrapper}>
            <ContactForm />
          </div>

        </div>
      </section>
    </>
  );
}
