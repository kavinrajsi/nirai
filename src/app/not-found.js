import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './not-found.module.scss';

export const metadata = {
  title: '404 — Page Not Found | Nirai',
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.inner}>
          <div className={styles.illustration} aria-hidden="true">
            <svg
              viewBox="0 0 320 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.building}
            >
              {/* Sky gradient background */}
              <rect width="320" height="220" fill="#f4f5ef" rx="4" />

              {/* Ground */}
              <rect x="0" y="180" width="320" height="40" fill="#e8ede8" />

              {/* Main building body */}
              <rect x="110" y="50" width="100" height="130" fill="#d4e6da" />
              <rect x="110" y="50" width="100" height="130" stroke="#006f3b" strokeWidth="1.5" />

              {/* Building floors — horizontal lines */}
              <line x1="110" y1="80" x2="210" y2="80" stroke="#006f3b" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="110" y1="110" x2="210" y2="110" stroke="#006f3b" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="110" y1="140" x2="210" y2="140" stroke="#006f3b" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="110" y1="170" x2="210" y2="170" stroke="#006f3b" strokeWidth="0.8" strokeOpacity="0.4" />

              {/* Windows row 1 */}
              <rect x="124" y="58" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="153" y="58" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="182" y="58" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              {/* Windows row 2 */}
              <rect x="124" y="88" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="153" y="88" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="182" y="88" width="14" height="14" rx="1" fill="#bc9632" fillOpacity="0.5" />
              {/* Windows row 3 */}
              <rect x="124" y="118" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="153" y="118" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="182" y="118" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              {/* Windows row 4 */}
              <rect x="124" y="148" width="14" height="14" rx="1" fill="#bc9632" fillOpacity="0.5" />
              <rect x="153" y="148" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />
              <rect x="182" y="148" width="14" height="14" rx="1" fill="#006f3b" fillOpacity="0.25" />

              {/* Door */}
              <rect x="147" y="158" width="26" height="22" rx="1" fill="#006f3b" fillOpacity="0.5" />
              <circle cx="170" cy="169" r="1.5" fill="#fff" />

              {/* Rooftop detail */}
              <rect x="105" y="44" width="110" height="8" fill="#006f3b" />
              <rect x="148" y="36" width="24" height="10" fill="#bc9632" />

              {/* Trees */}
              <ellipse cx="70" cy="168" rx="22" ry="20" fill="#006f3b" fillOpacity="0.55" />
              <rect x="68" y="172" width="4" height="12" fill="#5a4030" />
              <ellipse cx="258" cy="165" rx="18" ry="16" fill="#006f3b" fillOpacity="0.45" />
              <rect x="256" y="170" width="4" height="10" fill="#5a4030" />

              {/* Question mark overlay */}
              <text
                x="160"
                y="40"
                textAnchor="middle"
                fontSize="26"
                fontWeight="700"
                fill="#bc9632"
                fontFamily="serif"
              >
                ?
              </text>
            </svg>
          </div>

          <div className={styles.content}>
            <p className={styles.code}>404</p>
            <h1 className={styles.heading}>Page not found</h1>
            <p className={styles.body}>
              This space is still being crafted. The page you&apos;re looking
              for doesn&apos;t exist or may have moved.
            </p>

            <div className={styles.actions}>
              <Link href="/" className={styles.btnPrimary}>
                <span className={styles.btnGold} />
                <span className={styles.btnGreen} />
                <span className={styles.btnContent}>
                  <span className={styles.btnLabel}>Back to Home</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8H13M13 8L9 4M13 8L9 12"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>

              <Link href="/contact" className={styles.btnOutline}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
