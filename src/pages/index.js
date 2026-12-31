
import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

// ==============================
// CERTIFICATIONS
// ==============================

const certifications = [
  {
    image: 'sap',
    name: 'SAP-Joule Studio Developer',
    code: 'C_JSD',
  },
  {
    image: 'Microsoft',
    name: 'Power BI Data Analyst',
    code: 'PL-300',
  },
  {
    image: 'Azure',
    name: 'Azure Data Fundamentals',
    code: 'DP-900',
  },
];

// ==============================
// HOME PAGE
// ==============================

export default function Home() {

  // IMAGE PATHS
  const profileImage = useBaseUrl('/img/profile.jpg');

  const certificationImages = {
    sap: useBaseUrl('/img/SAP Certified-Joule Studio Developer.png'),
    Microsoft: useBaseUrl('/img/Power BI Data Analyst Associate.png'),
    Azure: useBaseUrl('/img/azure-data-fundamentals.png'),
  };

  return (
    <Layout
      title="About Me"
      description="Santha K - PostgreSQL Database Engineer | Linux | AWS | Azure"
      noFooter
    >

      <main>

        {/* =================================
            PROFESSIONAL PROFILE SECTION
        ================================= */}

        <section className={styles.hero}>

          <div className={styles.heroContent}>

            {/* PROFILE PHOTOGRAPH */}

            <img
              src={profileImage}
              alt="Santha K - Profile photograph"
              className={styles.profileImage}
            />

            {/* PROFILE INFORMATION */}

            <div className={styles.profileInfo}>

              <p className={styles.greeting}>
                HELLO, I'M
              </p>

              <h1>
                Santha K
              </h1>

              <h2>
                SAP FICO Consultant | SAP S/4HANA | Financial Accounting & Controlling
              </h2>

              <p className={styles.aboutText}>
Experienced SAP FICO Consultant specializing in SAP S/4HANA and ECC, with expertise in Financial Accounting (FI), Controlling (CO), financial process optimization, and enterprise finance solutions. Passionate about streamlining financial operations and delivering effective business solutions.
              </p>

            </div>

          </div>

        </section>


        {/* =================================
            CERTIFICATIONS SECTION
        ================================= */}

        <section className={styles.certifications}>

          <div className={styles.certGrid}>

            {certifications.map((cert) => (

              <article
                className={styles.certCard}
                key={cert.name}
              >

                <img
                  src={certificationImages[cert.image]}
                  alt={cert.name}
                />

                <h3>
                  {cert.name}
                </h3>

                <p>
                  {cert.code}
                </p>

              </article>

            ))}

          </div>

        </section>

      </main>


      {/* =================================
          MINIMAL CONTACT FOOTER
      ================================= */}

      <footer className={styles.contactFooter}>

        {/* CENTRE DIVIDER */}

        <div className={styles.footerLine}></div>


        {/* CONTACT ICONS */}

        <div className={styles.contactIcons}>

          {/* WHATSAPP */}

          <a
            href="https://wa.me/918330921804"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className={styles.whatsapp}
          >

            <svg viewBox="0 0 24 24" aria-hidden="true">

              <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.6 5.96L.12 24l6.3-1.65a11.85 11.85 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.47-8.44ZM12.1 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.74.98.99-3.65-.24-.37a9.88 9.88 0 1 1 8.4 4.63Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.1 4.48.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/>

            </svg>

          </a>


          {/* TELEGRAM */}

          <a
            href="https://t.me/918330921804"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className={styles.telegram}
          >

            <svg viewBox="0 0 24 24" aria-hidden="true">

              <path d="M22 2 2.9 9.4c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 6.1c.2.7.1 1 .8 1 .5 0 .8-.2 1.1-.5l2.4-2.3 5 3.7c.9.5 1.5.2 1.7-.8L23.9 3c.3-1.2-.5-1.7-1.9-1ZM8.4 12.1l10.8-6.8c.5-.3.9-.1.5.2l-8.9 8-.3 3.3-2.1-4.7Z"/>

            </svg>

          </a>


          {/* EMAIL */}

          <a
            href="mailto:santhak.b@hotmail.com"
            aria-label="Email"
            title="Email"
            className={styles.email}
          >

            <svg viewBox="0 0 24 24" aria-hidden="true">

              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/>

            </svg>

          </a>

        </div>

      </footer>

    </Layout>
  );
}
