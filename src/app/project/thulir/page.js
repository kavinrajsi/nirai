'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CtaButton from '@/components/CtaButton';
import AmenityPower from '@/components/icons/AmenityPower';
import AmenitySecurity from '@/components/icons/AmenitySecurity';
import AmenityWater from '@/components/icons/AmenityWater';
import AmenityMaintenance from '@/components/icons/AmenityMaintenance';
import AmenityGarden from '@/components/icons/AmenityGarden';
import AmenityEv from '@/components/icons/AmenityEv';
import styles from './project.module.scss';


function ChevronDown() {
  return (
    <svg width="13" height="8" viewBox="0 0 13 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1L6.5 7L12 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const amenities = [
  { icon: <AmenityPower />, label: 'Provision for power backup' },
  { icon: <AmenitySecurity />, label: 'Security' },
  { icon: <AmenityWater />, label: 'Water Storage' },
  { icon: <AmenityMaintenance />, label: 'Maintenance Staff' },
  { icon: <AmenityGarden />, label: 'Garden View' },
  { icon: <AmenityEv />, label: 'Aesthetically designed landscape garden' },
];

const advantages = [
  {
    label: 'Educational Institutions',
    items: [
      'DAV Boys Senior Secondary School',
      'Chettinad Vidyashram — 0.8 km',
      'Don Bosco Matriculation School — 1.2 km',
      'Madras University Centenary Building — 2 km',
      'Loyola College — 2.5 km',
    ],
  },
  {
    label: 'IT Parks',
    items: [
      'DLF IT Park (Guindy) — 6 km',
      'Ramanujan IT City — 7 km',
      'TIDEL Park — 8 km',
      'Olympia Tech Park — 9 km',
    ],
  },
  {
    label: 'Nearby Metro Stations',
    items: [
      'Anna Nagar East Metro — 0.6 km',
      'Anna Nagar Tower Metro — 1.1 km',
      'Thirumangalam Metro — 1.8 km',
      'Koyambedu Metro Interchange — 3 km',
    ],
  },
  {
    label: 'Healthcare',
    items: [
      'Apollo Hospitals (Greams Road) — 4 km',
      'MIOT International Hospital — 5 km',
      'Fortis Malar Hospital — 6 km',
      'SKS Hospital — 1.5 km',
    ],
  },
  {
    label: 'Shopping & Entertainment',
    items: [
      'Express Avenue Mall — 5 km',
      'City Centre Mall — 6 km',
      'Anna Nagar Tower Park — 1 km',
      'Koyambedu Market — 3 km',
    ],
  },
];

const galleryImages = [
  { src: '/images/project-gallery1.jpg', alt: 'Project gallery 1' },
  { src: '/images/project-gallery2.jpg', alt: 'Project gallery 2' },
  { src: '/images/project-gallery3.jpg', alt: 'Project gallery 3' },
];

export default function ProjectDetailPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <Header />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image
              src="/images/project-hero.jpg"
              alt="Thulir by Nirai"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            />
          </div>
          <div className={styles.heroOverlay} />
        </section>

        {/* ── Project Intro ─────────────────────────────────────────── */}
        <section className={styles.intro}>
          <div className={styles.introInner}>
            <div className={styles.introImages}>
              <Image
                src="/images/project-aerial.jpg"
                alt="Thulir aerial view"
                width={320}
                height={300}
                className={styles.introImgMain}
                style={{ objectFit: 'cover' }}
              />
              <Image
                src="/images/project-interior1.jpg"
                alt="Thulir interior"
                width={200}
                height={300}
                className={styles.introImgSecondary}
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.introContent}>
              <h1 className={styles.introTitle}>Thulir by Nirai</h1>
              <p className={styles.introText}>
                Thulir by Nirai is a Stilt + G+5 residential building in Anna
                Nagar, Chennai, blending institutional-grade standards with
                contemporary comforts like secure access, EV charging and more.
                The project epitomises fulfillment as it strikes the perfect
                balance to urban living complemented by lush green surroundings.
              </p>
            </div>
          </div>
        </section>

        {/* ── Stats Bar ─────────────────────────────────────────────── */}
        <section className={styles.statsBar}>
          <div className={styles.statsInner}>
            <div className={styles.stat}>
              <p className={styles.statValue}>CMDA &amp; RERA</p>
              <p className={styles.statLabel}>Approved</p>
            </div>
            <div className={styles.stat}>
              <p className={styles.statValue}>5392</p>
              <p className={styles.statLabel}>Sq ft+</p>
            </div>
            <div className={styles.stat}>
              <p className={styles.statValue}>15+</p>
              <p className={styles.statLabel}>Facilities</p>
            </div>
            <div className={styles.statsAction}>
              <CtaButton href="#">Download Brochure</CtaButton>
            </div>
          </div>
        </section>

        {/* ── Amenities ─────────────────────────────────────────────── */}
        <section className={styles.amenities}>
          <div className={styles.amenitiesInner}>
            <h2 className={styles.sectionHeading}>Amenities</h2>
            <div className={styles.amenityGrid}>
              {amenities.map((a) => (
                <div key={a.label} className={styles.amenityItem}>
                  <div className={styles.amenityIcon}>{a.icon}</div>
                  <p className={styles.amenityLabel}>{a.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery ───────────────────────────────────────────────── */}
        <section className={styles.gallery}>
          <div className={styles.galleryInner}>
            <div className={styles.galleryHeadWrap}>
              <h2 className={styles.sectionHeading}>Gallery</h2>
            </div>
            <div className={styles.galleryTrack}>
              {galleryImages.map((img, i) => (
                <div key={i} className={styles.galleryItem}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 67vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Advantages ────────────────────────────────────────────── */}
        <section className={styles.advantages}>
          <div className={styles.advantagesInner}>
            <div className={styles.advantagesList}>
              <h2 className={styles.sectionHeading}>Advantages</h2>
              {advantages.map((adv, i) => (
                <div key={adv.label} className={styles.advantageItem}>
                  <button
                    className={styles.advantageRow}
                    onClick={() => toggle(i)}
                    aria-expanded={openIndex === i}
                  >
                    <p className={styles.advantageLabel}>{adv.label}</p>
                    <span className={`${styles.advantageIcon} ${openIndex === i ? styles.advantageIconOpen : ''}`}>
                      <ChevronDown />
                    </span>
                  </button>
                  {openIndex === i && (
                    <ul className={styles.advantageSubList}>
                      {adv.items.map((item) => (
                        <li key={item} className={styles.advantageSubItem}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <Image
              src="/images/project-exterior.jpg"
              alt="Thulir exterior"
              width={387}
              height={366}
              className={styles.advantageImg}
              style={{ objectFit: 'cover' }}
            />
          </div>
        </section>

        {/* ── Floor Layout & Location ───────────────────────────────── */}
        <section className={styles.floorLayout}>
          <div className={styles.floorLayoutInner}>
            <h2 className={styles.sectionHeading}>Floor Layout &amp; Location</h2>
            <div className={styles.floorPlans}>
              <Image
                src="/images/floor-plan-1.jpg"
                alt="Floor plan 1"
                width={285}
                height={417}
                className={styles.floorPlanImg}
                style={{ objectFit: 'contain', background: '#fff' }}
              />
              <Image
                src="/images/floor-plan-2.jpg"
                alt="Floor plan 2"
                width={285}
                height={417}
                className={styles.floorPlanImg}
                style={{ objectFit: 'contain', background: '#fff' }}
              />
              <Image
                src="/images/project-location.jpg"
                alt="Project location map"
                width={590}
                height={417}
                className={styles.locationImg}
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
