import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from '../legal.module.scss';

export const metadata = {
  title: 'Terms & Conditions — Nirai',
  description:
    'Read the Terms & Conditions governing your use of the Nirai website and services.',
};

const sections = [
  {
    heading: '1. Acceptance of Terms',
    content: [
      {
        type: 'para',
        text: 'By accessing or using the Nirai website (nirai.in) or any of our services, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please refrain from using our website or services.',
      },
    ],
  },
  {
    heading: '2. Use of the Website',
    content: [
      {
        type: 'para',
        text: 'The content on this website is provided for general informational purposes about Nirai\'s real estate projects and services. You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others.',
      },
      {
        type: 'list',
        items: [
          'You must not use the site to transmit any unlawful, harmful, or offensive material',
          'You must not attempt to gain unauthorised access to any part of the website',
          'You must not reproduce, duplicate, or exploit any content from this site without written permission from Nirai',
        ],
      },
    ],
  },
  {
    heading: '3. Property Information and Pricing',
    content: [
      {
        type: 'para',
        text: 'All project details, floor plans, specifications, pricing, and availability displayed on this website are indicative and subject to change without prior notice. Final pricing, payment terms, and specifications will be confirmed at the time of booking through a formal sale agreement.',
      },
      {
        type: 'para',
        text: 'Images, renderings, and illustrations used on this website are for representational purposes only and may not reflect the exact final construction.',
      },
    ],
  },
  {
    heading: '4. Enquiries and Bookings',
    content: [
      {
        type: 'para',
        text: 'Submitting an enquiry or expressing interest through this website does not constitute a reservation or booking. A formal allotment or booking is effected only upon execution of a registered Sale Agreement and receipt of the booking amount as per Nirai\'s booking terms.',
      },
    ],
  },
  {
    heading: '5. Intellectual Property',
    content: [
      {
        type: 'para',
        text: 'All content on this website — including text, graphics, logos, images, and software — is the property of Nirai or its content suppliers and is protected under applicable intellectual property laws. Unauthorised use may give rise to a claim for damages.',
      },
    ],
  },
  {
    heading: '6. Third-Party Links',
    content: [
      {
        type: 'para',
        text: 'This website may contain links to third-party websites for your convenience. Nirai has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.',
      },
    ],
  },
  {
    heading: '7. Limitation of Liability',
    content: [
      {
        type: 'para',
        text: 'To the fullest extent permitted by law, Nirai shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on any information provided herein.',
      },
    ],
  },
  {
    heading: '8. Governing Law',
    content: [
      {
        type: 'para',
        text: 'These Terms & Conditions are governed by the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Erode, Tamil Nadu.',
      },
    ],
  },
  {
    heading: '9. Amendments',
    content: [
      {
        type: 'para',
        text: 'Nirai reserves the right to amend these Terms & Conditions at any time. The updated terms will be published on this page. Continued use of the website after any such change constitutes your acceptance of the new terms.',
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.tag}>Legal</span>
            <h1 className={styles.title}>Terms &amp; Conditions</h1>
            <p className={styles.meta}>Effective date: 1 January 2024</p>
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
              <p className={styles.calloutHeading}>Need clarification?</p>
              <p className={styles.calloutBody}>
                For any questions regarding these terms, contact us at{' '}
                <a href="mailto:Sales@nirai.in">Sales@nirai.in</a> or visit
                our office at New H-98/1, Periyar Nagar, Erode – 638 001.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
