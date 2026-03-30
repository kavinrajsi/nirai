import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from '../legal.module.scss';

export const metadata = {
  title: 'Disclaimer — Nirai',
  description:
    'Important disclaimer regarding the information and content provided on the Nirai website.',
};

const sections = [
  {
    heading: '1. General Disclaimer',
    content: [
      {
        type: 'para',
        text: 'The information contained on this website (nirai.in) is provided by Nirai for general informational purposes only. While we endeavour to keep the information up to date and accurate, Nirai makes no representations or warranties of any kind — express or implied — about the completeness, accuracy, reliability, or suitability of the information, products, services, or related graphics contained on the website.',
      },
    ],
  },
  {
    heading: '2. Project and Property Information',
    content: [
      {
        type: 'para',
        text: 'All project details, specifications, floor plans, amenities, images, and pricing displayed on this website are indicative in nature and are subject to change at the sole discretion of Nirai without prior notice.',
      },
      {
        type: 'list',
        items: [
          'Renderings and illustrations are artist\'s impressions and may not represent the final built form',
          'Dimensions and areas are approximate and may vary from final construction',
          'Amenities and common-area features shown are proposed and subject to regulatory approvals',
          'Pricing and payment plans are subject to revision and must be confirmed at the time of booking',
        ],
      },
    ],
  },
  {
    heading: '3. Not an Offer or Solicitation',
    content: [
      {
        type: 'para',
        text: 'Nothing on this website constitutes an offer, invitation to offer, or solicitation to purchase any property. The display of project information is purely for awareness purposes. Any purchase decision must be made only after a thorough independent verification of all facts, including legal title, approvals, and specifications.',
      },
    ],
  },
  {
    heading: '4. RERA Compliance',
    content: [
      {
        type: 'para',
        text: 'Prospective buyers are advised to refer to the relevant Real Estate (Regulation and Development) Act, 2016 (RERA) registration details for each project before making any purchase decision. RERA registration numbers and project-specific disclosures are available on request and on the Tamil Nadu RERA portal.',
      },
    ],
  },
  {
    heading: '5. No Professional Advice',
    content: [
      {
        type: 'para',
        text: 'Content on this website is not intended to constitute legal, financial, investment, or tax advice. Nirai strongly recommends that prospective purchasers seek independent legal and financial counsel before entering into any transaction.',
      },
    ],
  },
  {
    heading: '6. External Links',
    content: [
      {
        type: 'para',
        text: 'This website may contain hyperlinks to external websites. These links are provided for convenience only. Nirai has no control over the nature, content, and availability of those sites and does not endorse or take responsibility for the content of any linked website.',
      },
    ],
  },
  {
    heading: '7. Force Majeure',
    content: [
      {
        type: 'para',
        text: 'Nirai shall not be responsible for any delay or inability to perform its obligations that is caused by circumstances beyond its reasonable control, including but not limited to natural disasters, government orders, pandemic-related disruptions, or supply chain constraints.',
      },
    ],
  },
  {
    heading: '8. Limitation of Liability',
    content: [
      {
        type: 'para',
        text: 'Any reliance you place on the information published on this website is strictly at your own risk. In no event will Nirai be liable for any loss or damage — including without limitation indirect or consequential loss — arising out of, or in connection with, the use of this website.',
      },
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.tag}>Legal</span>
            <h1 className={styles.title}>Disclaimer</h1>
            <p className={styles.meta}>Last updated: 1 January 2024</p>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.bodyInner}>
            {sections.map((section) => (
              <div key={section.heading} className={styles.section}>
                <h2 className={styles.sectionHeading}>{section.heading}</h2>
                <div className={styles.sectionBody}>
                  {section.content.map((block, i) =>
                    block.type === 'list' ? (
                      <ul key={i} className={styles.list}>
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i} className={styles.para}>
                        {block.text}
                      </p>
                    )
                  )}
                </div>
              </div>
            ))}

            <div className={styles.callout}>
              <p className={styles.calloutHeading}>Have a question?</p>
              <p className={styles.calloutBody}>
                If you have concerns about any content on this website, reach
                out to us at{' '}
                <a href="mailto:Sales@nirai.in">Sales@nirai.in</a> or call{' '}
                <a href="tel:04242260399">0424-2260399</a>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
