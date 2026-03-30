import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from '../legal.module.scss';

export const metadata = {
  title: 'Privacy Policy — Nirai',
  description:
    'Learn how Nirai collects, uses, and protects your personal information.',
};

const sections = [
  {
    heading: '1. Information We Collect',
    content: [
      {
        type: 'para',
        text: 'When you interact with Nirai through our website, enquiry forms, or direct communications, we may collect the following personal information:',
      },
      {
        type: 'list',
        items: [
          'Full name and contact details (phone number and email address)',
          'Location or address information when provided',
          'Property preferences and budget range shared during enquiries',
          'Communication records including emails and call notes',
          'Technical data such as IP address, browser type, and pages visited',
        ],
      },
    ],
  },
  {
    heading: '2. How We Use Your Information',
    content: [
      {
        type: 'para',
        text: 'We use the information collected solely to provide you with a better experience and to support your property journey with Nirai. Specifically, we use it to:',
      },
      {
        type: 'list',
        items: [
          'Respond to your property enquiries and service requests',
          'Share relevant project updates, pricing, and availability',
          'Schedule site visits and follow-up consultations',
          'Improve the quality of our website and services',
          'Comply with legal and regulatory obligations',
        ],
      },
    ],
  },
  {
    heading: '3. Sharing of Information',
    content: [
      {
        type: 'para',
        text: 'Nirai does not sell, trade, or rent your personal data to third parties. We may share your information only in the following limited circumstances:',
      },
      {
        type: 'list',
        items: [
          'With trusted service providers who assist us in operating our website or business, under strict confidentiality agreements',
          'When required by law or in response to valid legal processes',
          'To protect the rights, property, or safety of Nirai, our customers, or the public',
        ],
      },
    ],
  },
  {
    heading: '4. Data Retention',
    content: [
      {
        type: 'para',
        text: 'We retain your personal information only as long as necessary to fulfil the purposes outlined in this policy, or as required by applicable law. Once no longer needed, data is securely deleted or anonymised.',
      },
    ],
  },
  {
    heading: '5. Cookies and Tracking',
    content: [
      {
        type: 'para',
        text: 'Our website may use cookies and similar tracking technologies to analyse traffic patterns and improve your browsing experience. You can control cookie preferences through your browser settings. Note that disabling cookies may affect certain features of the site.',
      },
    ],
  },
  {
    heading: '6. Your Rights',
    content: [
      {
        type: 'para',
        text: 'You have the right to access, correct, or request deletion of the personal information we hold about you. To exercise any of these rights, please contact us using the details provided below.',
      },
    ],
  },
  {
    heading: '7. Security',
    content: [
      {
        type: 'para',
        text: 'We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.',
      },
    ],
  },
  {
    heading: '8. Changes to This Policy',
    content: [
      {
        type: 'para',
        text: 'Nirai reserves the right to update this Privacy Policy at any time. The revised policy will be posted on this page with an updated effective date. We encourage you to review this page periodically.',
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.tag}>Legal</span>
            <h1 className={styles.title}>Privacy Policy</h1>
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
              <p className={styles.calloutHeading}>Questions about your data?</p>
              <p className={styles.calloutBody}>
                Write to us at{' '}
                <a href="mailto:Sales@nirai.in">Sales@nirai.in</a> or call us
                at <a href="tel:04242260399">0424-2260399</a>. We will respond
                within 7 working days.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
