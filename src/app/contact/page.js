import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from './ContactForm';
import styles from './contact.module.scss';

export const metadata = {
  title: 'Contact Us — Nirai',
  description: 'Get in touch with Nirai. Talk to us about your dream home.',
};

function PhoneFillIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g clipPath="url(#phone-clip)">
        <path fillRule="evenodd" clipRule="evenodd" d="M2.26752 0.979974C2.43152 0.815955 2.62852 0.688683 2.84545 0.606601C3.06239 0.52452 3.2943 0.489504 3.5258 0.503878C3.7573 0.518252 3.98309 0.581687 4.18821 0.689975C4.39332 0.798262 4.57307 0.948927 4.71552 1.13197L6.39652 3.29397C6.70552 3.68997 6.81452 4.20697 6.69252 4.69397L6.17952 6.74697C6.15284 6.8535 6.1542 6.96512 6.18346 7.07097C6.21273 7.17682 6.2689 7.27328 6.34652 7.35097L8.65052 9.65397C8.72821 9.73159 8.82467 9.78776 8.93052 9.81703C9.03637 9.84629 9.14799 9.84765 9.25452 9.82097L11.3065 9.30797C11.5472 9.24786 11.7984 9.24327 12.0411 9.29455C12.2838 9.34584 12.5117 9.45164 12.7075 9.60397L14.8695 11.285C15.6465 11.889 15.7185 13.038 15.0225 13.733L14.0525 14.703C13.3595 15.396 12.3225 15.701 11.3555 15.361C8.88192 14.4903 6.63607 13.074 4.78452 11.217C2.92716 9.36552 1.51046 7.11966 0.639517 4.64597C0.299517 3.67897 0.604517 2.64197 1.29752 1.94797L2.26752 0.978974V0.979974Z" fill="#006F3B"/>
      </g>
      <defs>
        <clipPath id="phone-clip"><rect width="16" height="16" fill="white"/></clipPath>
      </defs>
    </svg>
  );
}

function EmailFillIcon() {
  return (
    <svg viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M0.05 1.555C0.150818 1.11324 0.398655 0.718813 0.752922 0.436308C1.10719 0.153804 1.54688-3.04944e-05 2 4.53414e-09H14C14.4531-3.04944e-05 14.8928 0.153804 15.2471 0.436308C15.6013 0.718813 15.8492 1.11324 15.95 1.555L8 6.414L0.05 1.555ZM0 2.697V9.801L5.803 6.243L0 2.697ZM6.761 6.83L0.191 10.857C0.353327 11.1993 0.609527 11.4884 0.929782 11.6908C1.25004 11.8931 1.62117 12.0004 2 12H14C14.3788 12.0001 14.7498 11.8926 15.0698 11.6901C15.3899 11.4876 15.6459 11.1983 15.808 10.856L9.238 6.829L8 7.586L6.761 6.829V6.83ZM10.197 6.244L16 9.801V2.697L10.197 6.243V6.244Z" fill="#006F3B"/>
    </svg>
  );
}

function LocationFillIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g clipPath="url(#loc-clip)">
        <path fillRule="evenodd" clipRule="evenodd" d="M8 16C8 16 14 10.314 14 6C14 4.4087 13.3679 2.88258 12.2426 1.75736C11.1174 0.632141 9.5913 0 8 0C6.4087 0 4.88258 0.632141 3.75736 1.75736C2.63214 2.88258 2 4.4087 2 6C2 10.314 8 16 8 16ZM8 9C8.79565 9 9.55871 8.68393 10.1213 8.12132C10.6839 7.55871 11 6.79565 11 6C11 5.20435 10.6839 4.44129 10.1213 3.87868C9.55871 3.31607 8.79565 3 8 3C7.20435 3 6.44129 3.31607 5.87868 3.87868C5.31607 4.44129 5 5.20435 5 6C5 6.79565 5.31607 7.55871 5.87868 8.12132C6.44129 8.68393 7.20435 9 8 9Z" fill="#006F3B"/>
      </g>
      <defs>
        <clipPath id="loc-clip"><rect width="16" height="16" fill="white"/></clipPath>
      </defs>
    </svg>
  );
}

const contactItems = [
  {
    icon: <PhoneFillIcon />,
    label: 'Tele Fax',
    value: '0424-2260399',
  },
  {
    icon: <EmailFillIcon />,
    label: 'Email',
    value: 'Sales@nirai.in',
  },
  {
    icon: <LocationFillIcon />,
    label: 'Address',
    value: 'New H-98/1, Periyar Nagar,\nErode - 638 001.',
    multiline: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image
              src="/images/contact-hero.jpg"
              alt="Nirai — Contact Us"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
            />
          </div>
          <div className={styles.heroOverlay} />
        </section>

        {/* ── Contact + Form ────────────────────────────────────────── */}
        <section className={styles.contactSection}>
          <div className={styles.contactInner}>
            {/* Contact details */}
            <div className={styles.contactInfo}>
              {contactItems.map((item) => (
                <div key={item.label} className={styles.contactItem}>
                  <div className={styles.contactIconWrap}>{item.icon}</div>
                  <div className={styles.contactItemBody}>
                    <p className={styles.contactItemLabel}>{item.label}</p>
                    {item.multiline ? (
                      item.value.split('\n').map((line, i) => (
                        <p key={i} className={styles.contactItemValue}>{line}</p>
                      ))
                    ) : (
                      <p className={styles.contactItemValue}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className={styles.formWrap}>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* ── Map ───────────────────────────────────────────────────── */}
        <section className={styles.mapSection}>
          <div className={styles.mapInner}>
            <h2 className={styles.mapHeading}>Find Us on Google Maps</h2>
            <Image
              src="/images/contact-map.jpg"
              alt="Nirai location on Google Maps"
              width={996}
              height={441}
              className={styles.mapImg}
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
