import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CtaButton from '@/components/CtaButton';
import IconEco from '@/components/icons/IconEco';
import IconStandards from '@/components/icons/IconStandards';
import IconQuality from '@/components/icons/IconQuality';
import IconTimeline from '@/components/icons/IconTimeline';
import IconHandover from '@/components/icons/IconHandover';
import IconService from '@/components/icons/IconService';
import styles from './home.module.scss';

function LocationIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 1C4.515 1 2.5 3.015 2.5 5.5C2.5 9 7 13 7 13C7 13 11.5 9 11.5 5.5C11.5 3.015 9.485 1 7 1ZM7 7C6.172 7 5.5 6.328 5.5 5.5C5.5 4.672 6.172 4 7 4C7.828 4 8.5 4.672 8.5 5.5C8.5 6.328 7.828 7 7 7Z" fill="#21201E"/>
    </svg>
  );
}

function PlotIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="1" width="12" height="12" rx="0.5" stroke="#21201E" strokeWidth="1.2"/>
      <path d="M1 5.5H13M6.5 1V13" stroke="#21201E" strokeWidth="1.2"/>
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 4L10 8L6 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const features = [
  { icon: <IconEco />, label: 'Planet-friendly Homes' },
  { icon: <IconStandards />, label: 'International Standards' },
  { icon: <IconQuality />, label: 'Top-quality Materials' },
  { icon: <IconTimeline />, label: 'Stringent on Timelines' },
  { icon: <IconHandover />, label: 'On-time Handovers' },
  { icon: <IconService />, label: 'Prompt Service Support' },
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image
              src="/images/hero-building.jpg"
              alt="Nirai — Fulfilling Living Spaces"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroHeading}>Fulfilling Living Spaces</h1>
              <p className={styles.heroSubtitle}>
                Drawing on a legacy of excellence spanning two decades
              </p>
            </div>
            <CtaButton href="/contact">Enquire Now</CtaButton>
          </div>

          <div className={styles.heroDots}>
            <span className={`${styles.dot} ${styles.dotActive}`} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
        </section>

        {/* ── About ─────────────────────────────────────────────────── */}
        <section className={`${styles.about} ${styles.sectionPad}`}>
          <div className={`${styles.container} ${styles.aboutInner}`}>
            <h2 className={styles.aboutHeading}>Welcome to Nirai</h2>
            <div className={styles.aboutRight}>
              <div className={styles.aboutText}>
                <p>Welcome to Nirai</p>
                <p>
                  We believe excellence is more than just a promise. It is a
                  tradition we&apos;ve perfected over years, delivering critical,
                  high-performance projects for clients across south India.
                  Backed by the GMS group&apos;s right portfolio of projects
                  spanning factories, universities, multi-specialty hospitals,
                  luxury hotels, large format auditoriums and more, our teams
                  continue to apply the same levels of engineering, rigour and
                  ethical standards to create premium living spaces.
                </p>
              </div>
              <CtaButton href="/about">Know More</CtaButton>
            </div>
          </div>
        </section>

        {/* ── Urban Living / Projects ───────────────────────────────── */}
        <section className={styles.urban}>
          <div className={styles.urbanImages}>
            <Image
              src="/images/apartment-villa.jpg"
              alt="Nirai luxury apartment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className={styles.urbanContent}>
            <div className={styles.urbanContentInner}>
              <div className={styles.urbanHeader}>
                <h2 className={styles.urbanHeading}>Urban living spaces</h2>
                <p className={styles.urbanText}>
                  Nirai is all about transforming living spaces into sanctuaries
                  of peace and harmony. We craft aesthetic living spaces that
                  fulfill life&apos;s deepest aspirations.
                </p>
              </div>

              <div className={styles.projectCards}>
                {/* Ongoing */}
                <div className={styles.projectColumn}>
                  <h3 className={styles.projectTitle}>Ongoing Projects</h3>
                  <div className={styles.projectCard}>
                    <Image
                      src="/images/building-tall.jpg"
                      alt="Thulir by Nirai"
                      width={285}
                      height={180}
                      className={styles.projectCardImg}
                      style={{ objectFit: 'cover' }}
                    />
                    <div className={styles.projectCardBody}>
                      <p className={styles.projectName}>Thulir by Nirai</p>
                      <div className={styles.projectMeta}>
                        <span className={styles.projectMetaItem}>
                          <LocationIcon />
                          Anna nagar
                        </span>
                        <span className={styles.projectMetaItem}>
                          <PlotIcon />
                          Premium Apartments
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.projectNav}>
                    <div className={styles.projectNavBtns}>
                      <button className={`${styles.navBtn} ${styles.navBtnPrev}`} aria-label="Previous">
                        <span className={styles.navBtnGold} />
                        <span className={styles.navBtnGreen} />
                        <span className={styles.navBtnContent}><ChevronRight /></span>
                      </button>
                      <button className={styles.navBtn} aria-label="Next">
                        <span className={styles.navBtnGold} />
                        <span className={styles.navBtnGreen} />
                        <span className={styles.navBtnContent}><ChevronRight /></span>
                      </button>
                    </div>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} />
                    </div>
                  </div>
                </div>

                {/* Upcoming */}
                <div className={styles.projectColumn}>
                  <h3 className={styles.projectTitle}>Upcoming Projects</h3>
                  <div className={`${styles.projectCard} ${styles.projectCardOverlay}`}>
                    <Image
                      src="/images/hero-building.jpg"
                      alt="GMS Anna Nagar"
                      width={285}
                      height={180}
                      className={styles.projectCardImg}
                      style={{ objectFit: 'cover' }}
                    />
                    <div className={styles.projectCardBody}>
                      <p className={styles.projectName}>GMS Anna Nagar</p>
                      <div className={styles.projectMeta}>
                        <span className={styles.projectMetaItem}>
                          <LocationIcon />
                          Anna nagar
                        </span>
                        <span className={styles.projectMetaItem}>
                          <PlotIcon />
                          Premium Apartment
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.projectNav}>
                    <div className={styles.projectNavBtns}>
                      <button className={`${styles.navBtn} ${styles.navBtnPrev}`} aria-label="Previous">
                        <span className={styles.navBtnGold} />
                        <span className={styles.navBtnGreen} />
                        <span className={styles.navBtnContent}><ChevronRight /></span>
                      </button>
                      <button className={styles.navBtn} aria-label="Next">
                        <span className={styles.navBtnGold} />
                        <span className={styles.navBtnGreen} />
                        <span className={styles.navBtnContent}><ChevronRight /></span>
                      </button>
                    </div>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Why Nirai ─────────────────────────────────────────────── */}
        <section className={`${styles.why} ${styles.sectionPad}`}>
          <div className={`${styles.container} ${styles.whyInner}`}>
            <div className={styles.whyLeft}>
              <h2 className={styles.whyHeading}>
                Why Nirai is all about fulfillment
              </h2>
              <CtaButton href="/contact">Talk to our expert</CtaButton>
            </div>

            <div className={styles.whyRight}>
              <div className={styles.featureRow}>
                {features.map((f) => (
                  <div key={f.label} className={styles.feature}>
                    <div className={styles.featureIcon}>{f.icon}</div>
                    <p className={styles.featureLabel}>{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ───────────────────────────────────────────────── */}
        <section className={`${styles.contact} ${styles.sectionPad}`}>
          <div className={styles.contactBg}>
            <Image
              src="/images/contact-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className={`${styles.container} ${styles.contactInner}`}>
            <div className={styles.contactInfo}>
              <h2 className={styles.contactTitle}>Talk to us</h2>
              <div className={styles.contactDetails}>
                <div className={styles.contactDetail}>
                  <p className={styles.contactDetailLabel}>Address</p>
                  <p className={styles.contactDetailText}>
                    New H-98/1, Periyar Nagar,
                    <br />
                    Erode - 638 001.
                  </p>
                </div>
                <div className={styles.contactDetail}>
                  <p className={styles.contactDetailLabel}>Tele Fax</p>
                  <p className={styles.contactDetailText}>0424-2260399</p>
                </div>
              </div>
            </div>

            <div className={styles.contactForm}>
              <div className={styles.formFields}>
                <input
                  type="text"
                  placeholder="Your name"
                  className={styles.formInput}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className={styles.formInput}
                />
                <input
                  type="email"
                  placeholder="Email"
                  className={styles.formInput}
                />
                <textarea
                  placeholder="Enter your message"
                  className={styles.formTextarea}
                />
              </div>
              <p className={styles.formDisclaimer}>
                By submitting this form, you agree to our{' '}
                <a href="/privacy">Privacy Policy</a> and{' '}
                <a href="/terms">Terms of Service</a>
              </p>
              <CtaButton>Submit</CtaButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
