import Link from 'next/link';
import styles from './Footer.module.scss';

function NiraiLogoWhite() {
  return (
    <svg viewBox="0 0 111 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Nirai">
      <g clipPath="url(#footer-logo-clip)">
        <path d="M20.0372 21.7356C21.2545 23.5304 22.0471 24.8681 23.0549 26.7081C22.8851 24.7834 22.8058 22.8644 22.8058 20.5221V10.9948C22.8058 8.2348 22.7209 6.56413 22.4718 4.64512H31.4005C31.1513 6.52462 31.0664 8.27995 31.0664 10.9948V33.1819C31.0664 35.733 31.191 37.652 31.4005 39.4074H22.2226C21.4696 37.8214 20.5015 36.2749 19.0803 34.1019L11.3236 22.4411C10.1913 20.7704 9.47789 19.5174 8.30589 17.2993C8.51538 19.1788 8.60031 21.4759 8.60031 23.5248V32.8827C8.60031 35.7669 8.68523 37.6069 8.93435 39.4017H0C0.24912 37.7706 0.334047 35.9362 0.334047 32.8432V10.8706C0.334047 8.44927 0.24912 6.56413 0 4.64512H9.09855C9.51752 5.77395 10.4404 7.44462 12.0767 9.8716L20.0428 21.7412L20.0372 21.7356Z" fill="white"/>
        <path d="M45.0171 13.9241C44.768 15.6399 44.6831 17.3106 44.6831 20.2342V33.1029C44.6831 35.3605 44.8077 37.6182 45.0171 39.413H36.2583C36.5074 37.3642 36.5923 35.7782 36.5923 33.1029V20.2342C36.5923 17.5194 36.5074 15.8036 36.2583 13.9241H45.0171Z" fill="white"/>
        <path d="M68.3269 21.4421C66.3962 20.8551 65.3487 20.6463 64.0522 20.6463C61.912 20.6463 60.2814 21.3969 59.0641 22.9039C58.2658 23.9086 57.977 24.7834 57.8072 26.6234V33.1424C57.8072 35.8177 57.8921 37.4037 58.1412 39.413H49.4617C49.7108 37.3247 49.7957 35.8177 49.7957 33.1029V20.2342C49.7957 17.1864 49.7108 15.7189 49.4617 13.9241H57.8015V17.2259C59.8568 14.5506 62.3706 13.4218 66.1867 13.4218C67.5285 13.4218 68.3665 13.5064 70.3368 13.9241L68.3269 21.4477V21.4421Z" fill="white"/>
        <path d="M89.6606 21.9444C89.6606 19.9407 88.4433 19.0207 85.6803 19.0207C82.9174 19.0207 81.5699 19.8956 80.9414 21.9444L72.9356 20.6463C73.7735 18.1798 74.6964 16.8421 76.4572 15.5891C78.722 14.0031 81.8246 13.2073 85.8898 13.2073C88.9925 13.2073 92.0102 13.7943 93.6465 14.6691C96.3302 16.1309 97.5022 18.4281 97.5022 22.1927V33.4754C97.5022 36.0265 97.5871 37.5279 97.7966 39.4074H89.6663V37.4827C87.3166 39.2775 84.9726 39.9887 81.5359 39.9887C78.3483 39.9887 75.959 39.238 74.2831 37.6915C72.7714 36.3144 71.9787 34.3051 71.9787 32.0079C71.9787 29.3777 73.0262 27.2838 75.0361 25.9066C77.1763 24.3996 79.9845 23.5248 83.7553 23.1918C85.3916 23.0224 86.6485 22.9829 89.6663 22.8983V21.9388L89.6606 21.9444ZM89.6606 28.2545C85.9295 28.3392 84.129 28.548 82.4078 29.0899C80.8961 29.5922 79.9789 30.6364 79.9789 31.8499C79.9789 33.3568 81.2358 34.2317 83.4156 34.2317C85.1368 34.2317 87.0222 33.6052 88.1546 32.6457C89.1171 31.8104 89.6663 30.6815 89.6663 29.4285V28.2602L89.6606 28.2545Z" fill="white"/>
        <path d="M111 13.9241C110.751 15.6399 110.666 17.3106 110.666 20.2342V33.1029C110.666 35.3605 110.791 37.6182 111 39.413H102.241C102.49 37.3642 102.575 35.7782 102.575 33.1029V20.2342C102.575 17.5194 102.49 15.8036 102.241 13.9241H111Z" fill="white"/>
        <path d="M105.842 10.2836L111 5.14181L105.842 0L102.575 3.25102H44.6774L41.4162 0L36.2583 5.14181L41.4162 10.2836L44.6774 7.02695H102.575L105.842 10.2836Z" fill="white"/>
      </g>
      <defs>
        <clipPath id="footer-logo-clip">
          <rect width="111" height="40" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Ongoing Projects', href: '/project' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact us', href: '/contact' },
];

const otherLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logoLink}>
              <NiraiLogoWhite />
            </Link>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <p className={styles.linkGroupTitle}>Quick links</p>
              <ul className={styles.linkList}>
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <p className={styles.linkGroupTitle}>Other links</p>
              <ul className={styles.linkList}>
                {otherLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2024 Copyrights Nirai</p>
          <p className={styles.credit}>
            Made by{' '}
            <a
              href="https://madarth.com/?utm_source=nirai&utm_medium=website&utm_campaign=footer_credit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Madarth<sup>&reg;</sup>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
