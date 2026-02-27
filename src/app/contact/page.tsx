import ContactForm from '@/components/ContactForm';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact Us | T P Katruwar',
  description: 'Get in touch with T P Katruwar Ginning & Pressing for inquiries and bulk orders.',
};

export default function Contact() {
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
                  <p>T P Katruwar Ginning & Pressing Factory<br/>Manwath, Maharashtra, India</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📞</div>
                <div>
                  <strong>Phone / WhatsApp</strong>
                  <p>+91 XXXXX XXXXX</p>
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
                    <a href="mailto:info@tpkatruwar.com" className={styles.emailLink}>
                      info@tpkatruwar.com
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
