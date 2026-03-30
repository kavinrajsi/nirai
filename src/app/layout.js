import { Anek_Tamil } from 'next/font/google';
import './globals.scss';

const anekTamil = Anek_Tamil({
  variable: '--font-anek-tamil',
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'Nirai - Fulfilling Living Spaces',
  description:
    'Drawing on a legacy of excellence spanning two decades, Nirai crafts premium living spaces across South India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={anekTamil.variable}>
      <body>
        {children}
        <a href="tel:+918428280000" className="mobile-call-bar" aria-label="Call us">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path fillRule="evenodd" clipRule="evenodd" d="M2.26752 0.979974C2.43152 0.815955 2.62852 0.688683 2.84545 0.606601C3.06239 0.52452 3.2943 0.489504 3.5258 0.503878C3.7573 0.518252 3.98309 0.581687 4.18821 0.689975C4.39332 0.798262 4.57307 0.948927 4.71552 1.13197L6.39652 3.29397C6.70552 3.68997 6.81452 4.20697 6.69252 4.69397L6.17952 6.74697C6.15284 6.8535 6.1542 6.96512 6.18346 7.07097C6.21273 7.17682 6.2689 7.27328 6.34652 7.35097L8.65052 9.65397C8.72821 9.73159 8.82467 9.78776 8.93052 9.81703C9.03637 9.84629 9.14799 9.84765 9.25452 9.82097L11.3065 9.30797C11.5472 9.24786 11.7984 9.24327 12.0411 9.29455C12.2838 9.34584 12.5117 9.45164 12.7075 9.60397L14.8695 11.285C15.6465 11.889 15.7185 13.038 15.0225 13.733L14.0525 14.703C13.3595 15.396 12.3225 15.701 11.3555 15.361C8.88192 14.4903 6.63607 13.074 4.78452 11.217C2.92716 9.36552 1.51046 7.11966 0.639517 4.64597C0.299517 3.67897 0.604517 2.64197 1.29752 1.94797L2.26752 0.978974V0.979974Z" fill="white"/>
          </svg>
          <span>+91 84282 80000</span>
        </a>
      </body>
    </html>
  );
}
