import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import articlesData from '@/data/articles.json';
import AnimatedMetricsStrip from '@/components/animated-metrics-strip';

export const metadata: Metadata = {
  title: 'Prof. Dr. Cihan Çetinkaya | Industrial Engineering & Decision Systems',
  description:
    'Official website of Prof. Dr. Cihan Çetinkaya. Head of Information Technologies Dept. at Adana Alparslan Türkeş Science and Technology University. Multi-criteria decision making (MCDM), business analytics, supply chain optimization, and executive advisory.',
};

export default function EnglishHomePage() {
  const recentArticles = (articlesData as any[]).slice(0, 3);

  const partners = [
    { name: 'Turkish Informatics Association (TBD)', src: '/assets/img/TBD_Logo_256x256.webp' },
    { name: 'TEMSA Global', src: '/assets/img/temsa-logo.webp' },
    { name: 'Morven Decision Support', src: '/assets/img/morven-logo-black.webp' },
    { name: 'Şölen', src: '/assets/img/solen-logo.webp' },
    { name: 'Altek Industrial', src: '/assets/img/altek-logo.webp' },
    { name: 'SEYTİM Innovation Center', src: '/assets/img/seytim-logo-transparent.webp' },
  ];

  return (
    <main>
      {/* ================= Hero Section ================= */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div>
            <h1 id="hero-heading" className="hero-name">
              Prof. Dr. Cihan Çetinkaya
            </h1>

            <div className="hero-role">
              Academician &bull; Strategic Advisor
            </div>

            <p className="hero-bio-lead" style={{ textAlign: 'justify' }}>
              Bringing together over 20 years of professional and 12 years of academic expertise under the INOVEXA framework, Prof. Dr. Cihan Çetinkaya is an academician and strategic advisor specialized in digital transformation, data-driven decision-making, and multi-criteria decision models.
            </p>

            <p className="hero-bio-lead" style={{ textAlign: 'justify' }}>
              Having authored more than 100 scientific publications, Prof. Dr. Çetinkaya enables organizations to establish measurable, mathematically modeled, and sustainable systems. Collaborating with industrial enterprises, public institutions, and international brands, he transforms visionary strategies into actionable, robust decision mechanisms.
            </p>

            <div className="hero-actions">
              <Link href="/en/activities" className="btn btn-primary">
                Corporate Activities
              </Link>
              <Link href="/en/publications" className="btn btn-secondary">
                Publications (100+)
              </Link>
              <Link href="/en/about" className="btn btn-secondary">
                Biography &amp; CV
              </Link>
            </div>
          </div>

          <div>
            <div className="hero-photo-box">
              <img
                src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                alt="Prof. Dr. Cihan Çetinkaya"
                width="460"
                height="420"
              />
              <div className="hero-social-links" aria-label="Academic and Professional Profiles">
                <a
                  href="https://www.linkedin.com/in/cihancetinkaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn linkedin"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <svg viewBox="0 0 448 512" width="20" height="20" fill="currentColor">
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                  </svg>
                </a>
                <a
                  href="https://scholar.google.com/citations?user=ra4B_88AAAAJ&hl=en&oi=ao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn scholar"
                  title="Google Scholar Profile"
                  aria-label="Google Scholar Profile"
                >
                  <svg viewBox="0 0 384 512" width="20" height="20" fill="currentColor">
                    <path d="M 343.75868,106.66243 V 79.430205 L 363.52365,63.999997 H 149.63354 L 20.476345,176.2736 h 85.656075 c -0.15534,2.12494 -0.21914,4.04644 -0.21914,6.22563 0,20.84472 7.2192,38.08662 21.67203,51.86089 14.45284,13.79702 32.25124,20.64784 53.32651,20.64784 4.92319,0 9.75059,-0.36794 14.43842,-1.02419 -2.90722,6.50082 -4.37457,12.52302 -4.37457,18.14228 0,9.87526 4.49924,20.4304 13.46715,31.6418 -39.23377,2.6705 -68.06112,9.73264 -86.43702,21.16322 -10.53108,6.49907 -19.000207,14.70396 -25.390349,24.5311 -6.390569,9.89933 -9.577754,20.51525 -9.577754,31.9616 0,9.64822 2.062375,18.33611 6.21907,26.06233 4.156694,7.7263 9.577757,14.07047 16.312223,18.98408 6.71825,4.96781 14.46899,9.10088 23.219,12.46874 8.73429,3.34378 17.40643,5.71858 26.06106,7.06258 8.62707,1.34222 17.20471,1.9985 25.70579,1.9985 13.46887,0 26.95353,-1.73428 40.54711,-5.18707 13.56165,-3.48461 26.28022,-8.64143 38.17105,-15.4927 11.85935,-6.80488 21.51545,-16.0865 28.9219,-27.7183 7.39024,-11.67998 11.09457,-24.80499 11.09457,-39.33613 0,-11.01584 -2.24964,-21.03852 -6.7502,-30.14073 -4.46864,-9.07202 -9.93785,-16.54102 -16.45271,-22.34403 -6.5008,-5.81263 -12.99987,-11.15539 -19.51512,-15.9679 -6.50083,-4.84488 -12.00021,-9.75058 -16.46884,-14.8129 -4.4848,-5.04657 -6.73444,-10.05419 -6.73444,-14.98395 0,-4.92145 1.73422,-9.67183 5.21588,-14.26559 3.45451,-4.6095 7.67376,-9.04795 12.60967,-13.30571 4.93756,-4.24944 9.87523,-8.96788 14.79665,-14.13302 4.92147,-5.14719 9.14072,-11.82739 12.60971,-20.00822 3.48467,-8.17907 5.20318,-17.44489 5.20318,-27.75679 0,-13.4527 -2.54714,-24.46065 -7.54735,-33.31348 -0.59369,-1.02243 -1.21757,-1.80338 -1.87511,-3.02225 l 56.90745,-46.672136 v 17.118526 c -7.39373,0.92969 -6.62422,5.34582 -6.62422,10.6352 v 128.66719 c 0,5.95832 4.8751,10.83382 10.83386,10.83382 h 3.98869 c 5.95835,0 10.83386,-4.87506 10.83386,-10.83382 V 117.29282 c 0,-5.27669 0.77741,-9.68801 -6.56167,-10.63039 z M 236.39865,329.14114 c 1.14099,0.7503 3.7039,2.78075 7.7184,6.03838 4.0495,3.24319 6.797,5.69582 8.26567,7.41432 1.43851,1.66381 3.5792,4.16501 6.37617,7.54734 2.81268,3.3744 4.7184,6.30394 5.71853,8.73425 1.00016,2.4767 2.01603,5.46089 3.04636,8.94556 0.98567,3.44488 1.48486,6.97595 1.48486,10.56169 0,17.04813 -6.56338,29.68007 -19.65604,37.85915 -13.125,8.18083 -28.76651,12.27368 -46.93767,12.27368 -9.18709,0 -18.2031,-1.09289 -27.06247,-3.1951 -8.84322,-2.11665 -17.31192,-5.3362 -25.39035,-9.60185 -8.07846,-4.25771 -14.57754,-10.20337 -19.50072,-17.79659 -4.93764,-7.64012 -7.40645,-16.41464 -7.40645,-26.24962 0,-10.32022 2.79692,-19.28987 8.42233,-26.90588 5.59343,-7.62564 12.93774,-13.3919 22.03208,-17.3154 9.0624,-3.94582 18.24946,-6.74232 27.56166,-8.39827 9.31221,-1.7023 18.79679,-2.555 28.43842,-2.555 4.46862,0 7.93582,0.25115 10.40465,0.69607 0.45456,0.21918 3.03188,2.07025 7.73456,5.56326 4.70401,3.46237 7.62565,5.59519 8.75047,6.38401 z m -3.35823,-100.5779 c -7.40648,8.85938 -17.73454,13.2882 -30.95363,13.2882 -11.85933,0 -22.29766,-4.76482 -31.26554,-14.31195 -8.99984,-9.52309 -15.42235,-20.32803 -19.34408,-32.43061 -3.93752,-12.10871 -5.90585,-23.98423 -5.90585,-35.648 0,-13.6942 3.59542,-25.35184 10.7809,-34.97598 7.18727,-9.64952 17.49915,-14.48477 30.93786,-14.48477 11.87507,0 22.37423,5.03825 31.43704,15.15677 9.09434,10.08482 15.60961,21.41303 19.5169,33.96799 3.92176,12.5392 5.87345,24.52979 5.87345,35.98399 0,13.44658 -3.70256,24.60984 -11.07663,33.45436 z" />
                  </svg>
                </a>
                <a
                  href="https://www.researchgate.net/profile/Cihan-Cetinkaya-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn researchgate"
                  title="ResearchGate Profile"
                  aria-label="ResearchGate Profile"
                >
                  <svg viewBox="0 0 384 512" width="20" height="20" fill="currentColor">
                    <path d="M 228.65968,408.10149 C 208.46616,386.12784 181.4422,350.83324 158.962,310.93516 c 37.13444,-8.68487 64.63318,-43.55027 64.63318,-78.38386 0,-51.3457 -39.88089,-75.17678 -92.16329,-75.17678 -27.02266,0 -48.583367,1.36546 -68.715441,1.36546 -18.369155,0 -36.722401,0 -48.154153,-0.4447 v 13.30466 l 17.401097,3.19159 c 11.968845,2.30214 18.78249,7.76579 18.78249,36.21494 v 180.59919 c 0,28.43543 -6.813222,33.92871 -18.78249,36.19953 l -17.401097,3.25258 v 13.25908 c 12.367998,-0.4447 33.912828,-1.3513 55.473533,-1.3513 20.62404,0 47.217451,0.9066 58.680561,1.3513 v -13.25908 l -23.84698,-3.25258 c -12.366696,-1.796 -18.813848,-7.7641 -18.813848,-36.19953 v -76.54225 c 11.002507,0.92078 20.624038,0.92078 35.325548,0.92078 27.95932,49.94887 54.55102,87.55896 69.65214,104.9618 13.779,16.52587 34.84949,27.05401 61.44162,27.05401 7.78128,0 16.02316,-1.36721 21.05458,-3.68315 v -11.89361 c -16.49625,0 -32.99204,-11.47725 -44.8702,-24.3213 z M 119.06392,295.34424 c -15.59093,0 -22.434257,-0.41463 -33.007939,-1.41103 V 178.91935 c 10.573682,-0.92079 24.751869,-0.92079 37.135739,-0.92079 38.53132,0 61.42745,20.19525 61.42745,56.83902 0,36.21495 -24.73641,60.50666 -65.55525,60.50666 z" />
                  </svg>
                </a>
                <a
                  href="https://www.webofscience.com/wos/author/record/53839410"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn wos clarivate"
                  title="Web of Science Profile"
                  aria-label="Web of Science Profile"
                >
                  <svg viewBox="0 0 512 512" width="20" height="20" fill="currentColor">
                    <path d="M 235.35568,7.9999988 C 211.96101,42.200846 193.19105,79.944801 179.68464,120.05202 275.49233,137.92323 362.26687,192.9131 424.19743,275.05203 449.10589,242.12159 469.54208,205.42916 484.90552,166.1 417.08876,88.469713 330.55362,33.645185 235.35568,7.9999988 Z M 424.19743,275.05203 C 362.26787,345.46121 275.48737,392.62982 179.68464,407.96447 193.26677,442.34555 212.07277,474.70922 235.54945,504 330.65447,481.98322 417.14431,434.99416 484.90552,368.50404 469.53878,334.78298 449.11151,303.28698 424.19743,275.05203 Z M 98.632613,122.50623 c -16.251934,0.1984 -32.455925,1.15072 -48.631144,2.96939 -30.518549,97.68654 -30.544667,201.45338 -0.06617,299.15016 43.178448,4.85915 86.861501,3.8989 129.747651,-2.84043 C 146.69829,339.91162 142.18137,250.51158 166.70197,166.1 c 3.69619,-12.84476 8.02461,-25.46333 12.9165,-37.78132 -26.7764,-4.20509 -53.90065,-6.1256 -80.987546,-5.81246 z" />
                  </svg>
                </a>
                <a
                  href="https://orcid.org/0000-0002-5899-8438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn orcid"
                  title="ORCID Researcher Profile"
                  aria-label="ORCID Researcher Profile"
                >
                  <svg viewBox="0 0 512 512" width="20" height="20" fill="currentColor">
                    <path d="m 336.6206,194.53756 c -7.12991,-3.32734 -13.8671,-5.55949 -20.25334,-6.61343 -6.36534,-1.09517 -16.57451,-1.61223 -30.71059,-1.61223 h -36.70409 v 152.74712 h 37.63425 c 14.6735,0 26.08126,-1.01267 34.22385,-3.01709 8.14259,-2.00442 14.92159,-4.52592 20.35674,-7.62608 5.43519,-3.07925 10.416,-6.8615 14.94192,-11.38742 14.4876,-14.71475 21.74129,-33.27334 21.74129,-55.7176 0,-22.05151 -7.44016,-40.05177 -22.34085,-53.98159 -5.49732,-5.16674 -11.82143,-9.44459 -18.88918,-12.79281 z M 255.99999,8.0000031 C 119.02153,8.0000031 8.0000034,119.04185 8.0000034,255.99998 8.0000034,392.95812 119.02153,504 255.99999,504 392.97849,504 504,392.95812 504,255.99998 504,119.04185 392.97849,8.0000031 255.99999,8.0000031 Z M 173.66372,365.51268 H 144.27546 V 160.1481 h 29.38826 z M 158.94954,138.69619 c -11.13935,0 -20.21208,-9.01056 -20.21208,-20.21208 0,-11.11841 9.05183,-20.191181 20.21208,-20.191181 11.18058,0 20.23244,9.051831 20.23244,20.191181 -0.0219,11.22184 -9.05186,20.21208 -20.23244,20.21208 z m 241.3866,163.59715 c -5.29051,12.54475 -12.83407,23.58066 -22.65053,33.08742 -9.98203,9.83734 -21.59659,17.19443 -34.84378,22.19616 -7.74983,3.01709 -14.83852,5.06335 -21.30725,6.11726 -6.4891,1.01267 -18.82759,1.50883 -37.07593,1.50883 H 219.5033 V 160.1481 h 69.23318 c 27.96195,0 50.03378,4.1541 66.31951,12.54476 16.26485,8.36977 29.18144,20.72859 38.79164,36.97254 9.61013,16.26483 14.4254,34.01757 14.4254,53.19607 0.0227,13.76426 -2.66619,26.90802 -7.93576,39.43187 z" />
                  </svg>
                </a>
                <a
                  href="mailto:ccetinkaya@atu.edu.tr"
                  className="hero-social-btn mail"
                  title="Send Email (ccetinkaya@atu.edu.tr)"
                  aria-label="Send Email (ccetinkaya@atu.edu.tr)"
                >
                  <svg viewBox="0 0 512 512" width="20" height="20" fill="currentColor">
                    <path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Key Metrics ================= */}
      <AnimatedMetricsStrip lang="en" />

      {/* ================= Quote Strip ================= */}
      <section className="quote-strip" aria-label="Motto">
        <div className="container">
          <blockquote className="quote-text">
            &ldquo;The issue is never a scarcity of data, but rather the absence of an accurate decision mechanism.&rdquo;
          </blockquote>
          <div className="quote-author">Prof. Dr. Cihan Çetinkaya</div>
        </div>
      </section>

      {/* ================= Corporate Services / Focus Areas ================= */}
      <section className="section" aria-labelledby="sec-services-title">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Expertise &amp; Capabilities</span>
            <h2 id="sec-services-title" className="section-title">Corporate Advisory &amp; Executive Programs</h2>
            <p className="section-desc">
              Bridging theoretical mathematical research with enterprise execution to design measurable, highly efficient operational systems.
            </p>
          </div>

          <div className="grid-services">
            {/* 1. Power BI */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by Lukas Blazek.webp" alt="Business Intelligence and Power BI Analytics" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Business Intelligence</div>
                <h3 className="service-title">Business Analytics &amp; Power BI</h3>
                <p className="service-desc">
                  Transforming complex ERP and transactional data into real-time interactive dashboards that provide decisive visibility for executive boards.
                </p>
                <ul className="service-features">
                  <li>DAX modeling &amp; data warehouse architecture</li>
                  <li>Executive sales, operational, and financial KPIs</li>
                  <li>Hands-on leadership workshops</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>

            {/* 2. AI for Executives */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by Igor Omilaev.webp" alt="Artificial Intelligence for Executives" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Strategic Tech</div>
                <h3 className="service-title">AI for Executives &amp; Leaders</h3>
                <p className="service-desc">
                  Integrating artificial intelligence into core business workflows, designing data-first roadmaps, and driving operational efficiency gains.
                </p>
                <ul className="service-features">
                  <li>Generative AI workflow adaptation</li>
                  <li>Enterprise data maturity audits</li>
                  <li>C-level strategic adoption plans</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>

            {/* 3. Supply Chain */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by CHUTTERSNAP.webp" alt="Supply Chain Optimization" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Optimization</div>
                <h3 className="service-title">Supply Chain Optimization</h3>
                <p className="service-desc">
                  Minimizing warehousing, inventory holding, and multi-echelon distribution costs through mathematical optimization models.
                </p>
                <ul className="service-features">
                  <li>Logistics center facility location analytics</li>
                  <li>Multi-criteria fleet and route dispatching</li>
                  <li>Green and sustainable supply chain networks</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>

            {/* 4. Digital Maturity */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by Homa Appliances.webp" alt="Digital Maturity Assessment" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Transformation</div>
                <h3 className="service-title">Digital Maturity Assessment</h3>
                <p className="service-desc">
                  Evaluating organizational digital capabilities according to TÜBİTAK DDX and global benchmarks to define an investment roadmap.
                </p>
                <ul className="service-features">
                  <li>As-is diagnosis and enterprise gap analysis</li>
                  <li>Prioritized digital transformation roadmap</li>
                  <li>Actionable ROI metrics and milestones</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>

            {/* 5. Industry 4.0 */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by Homa Appliances (1).webp" alt="Industry 4.0 Integration" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Smart Manufacturing</div>
                <h3 className="service-title">Industry 4.0 Integration</h3>
                <p className="service-desc">
                  Digitizing assembly lines, capturing IoT telemetry, and employing predictive maintenance to eliminate unplanned downtime.
                </p>
                <ul className="service-features">
                  <li>Smart factory architectural blueprints</li>
                  <li>Shop-floor data stream integration</li>
                  <li>Technical and financial feasibility analysis</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>

            {/* 6. Mentorship */}
            <article className="service-card">
              <div className="service-card-media">
                <img src="/assets/img/Image by Kenny Eliason.webp" alt="Corporate Training &amp; Mentorship" loading="lazy" />
              </div>
              <div className="service-card-body">
                <div className="service-badge">Leadership</div>
                <h3 className="service-title">Executive Mentorship &amp; Training</h3>
                <p className="service-desc">
                  Tailored executive coaching in decision science, statistical thinking, and operational excellence for engineering and management leaders.
                </p>
                <ul className="service-features">
                  <li>Case-driven interactive workshops</li>
                  <li>Tailored decision simulations</li>
                  <li>One-on-one leadership advisory</li>
                </ul>
                <Link href="/en/activities" className="service-link">
                  Explore Details &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================= Corporate Partners & Marquee ================= */}
      <section className="section partners-marquee-section" aria-labelledby="sec-partners-title">
        <div className="container text-center">
          <div className="partners-header">
            <div className="partners-badge">
              <span className="partners-pulse-dot" aria-hidden="true"></span>
              <span>ACADEMIA &amp; INDUSTRY COLLABORATIONS</span>
            </div>
            <h2 id="sec-partners-title" className="partners-main-title">Corporate Partners &amp; Project References</h2>
            <p className="partners-lead-desc">
              Esteemed industrial enterprises and public institutions where we co-create value in digital transformation, big data, and decision systems.
            </p>
          </div>
        </div>

        <div className="marquee-container" aria-label="Corporate Partners Carousel">
          <div className="marquee-track">
            {partners.map((p, i) => (
              <div key={`p1-${i}`} className="partner-card" title={p.name}>
                <div className="partner-card-media">
                  <img src={p.src} alt={p.name} loading="lazy" />
                </div>
              </div>
            ))}
            {/* Seamless Repeat */}
            {partners.map((p, i) => (
              <div key={`p2-${i}`} className="partner-card" title={p.name} aria-hidden="true">
                <div className="partner-card-media">
                  <img src={p.src} alt={p.name} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Pillars */}
        <div className="container">
          <div className="partners-premium-showcase">
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-briefcase" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Track Record</span>
                <h4 className="premium-trust-title">15+ Years Industry Advisory</h4>
                <p className="premium-trust-desc">Strategic Decision &amp; Operational Leadership</p>
              </div>
            </div>
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-project-diagram" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Analytics</span>
                <h4 className="premium-trust-title">Mathematical Optimization</h4>
                <p className="premium-trust-desc">Multi-Criteria Decision Making &amp; Algorithmic Modeling</p>
              </div>
            </div>
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-award" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">TÜBİTAK DDX &amp; TBD</span>
                <h4 className="premium-trust-title">Award-Winning Digital Frameworks</h4>
                <p className="premium-trust-desc">Certified National Informatics &amp; Maturity Models</p>
              </div>
            </div>
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-handshake" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Ecosystem</span>
                <h4 className="premium-trust-title">Public &amp; Private Partnerships</h4>
                <p className="premium-trust-desc">Collaborative Industry-Academia Solution Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Events & Field Gallery ================= */}
      <section className="section" aria-labelledby="sec-gallery-title">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-label">Field Highlights</span>
              <h2 id="sec-gallery-title" className="section-title">Conferences, Keynotes &amp; Industry Summits</h2>
              <p className="section-desc">
                Moments from international symposiums, enterprise transformation workshops, and technology summits.
              </p>
            </div>
            <Link href="/en/gallery" className="btn btn-secondary">
              View Full Gallery &rarr;
            </Link>
          </div>

          <div className="grid-gallery">
            <article className="gallery-card">
              <div className="gallery-card-media">
                <img src="/assets/img/34dd99_eecfb73f631647da8efe2376f15ea365_mv2.webp" alt="TÜBİTAK DDX Workshop" loading="lazy" />
              </div>
              <div className="gallery-card-body">
                <div className="gallery-tag">Consulting &amp; Analytics</div>
                <h3 className="gallery-title">TÜBİTAK DDX Digital Maturity Program</h3>
                <p className="gallery-desc">Maturity assessment and artificial intelligence roadmap workshops with industrial leaders.</p>
              </div>
            </article>
            <article className="gallery-card">
              <div className="gallery-card-media">
                <img src="/assets/img/34dd99_84626ddfdb5440c49207878ebf6bf265_mv2.webp" alt="TEKNOFEST Competitions" loading="lazy" />
              </div>
              <div className="gallery-card-body">
                <div className="gallery-tag">National Technology Initiative</div>
                <h3 className="gallery-title">TEKNOFEST Technology Competitions</h3>
                <p className="gallery-desc">Evaluating high-impact engineering projects with young innovators and researchers.</p>
              </div>
            </article>
            <article className="gallery-card">
              <div className="gallery-card-media">
                <img src="/assets/img/34dd99_8d8118b224714eac8864f95650d40304_mv2.webp" alt="Morven Digital Transformation" loading="lazy" />
              </div>
              <div className="gallery-card-body">
                <div className="gallery-tag">Enterprise Case</div>
                <h3 className="gallery-title">Morven Enterprise Transformation</h3>
                <p className="gallery-desc">Implementing data-driven decision support models across manufacturing and retail supply chains.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================= Featured Publications ================= */}
      <section className="section" aria-labelledby="sec-pubs-title">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-label">Scientific Research</span>
              <h2 id="sec-pubs-title" className="section-title">Featured Academic Publications</h2>
              <p className="section-desc">
                Recent articles published in prestigious SCI/SSCI indexed international journals in decision sciences and supply chain.
              </p>
            </div>
            <Link href="/en/publications" className="btn btn-secondary">
              All Publications (100+) &rarr;
            </Link>
          </div>

          <div className="pub-list">
            <div className="pub-entry">
              <div className="pub-year-badge">2024</div>
              <div className="pub-details">
                <h3 className="pub-title-text">
                  A Novel Spherical Fuzzy AHP-TOPSIS Methodology for Sustainable Supplier Selection in Automotive Industry
                </h3>
                <div className="pub-journal">
                  Journal of Cleaner Production &bull; Elsevier (SCI-Expanded, Q1, IF: 11.1)
                </div>
                <div className="pub-meta-tags">
                  Çetinkaya, C., et al. &bull; Sustainable Supply Chain &bull; Fuzzy Decision Making
                </div>
              </div>
              <Link href="/en/publications" className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }}>
                Details &rarr;
              </Link>
            </div>

            <div className="pub-entry">
              <div className="pub-year-badge">2023</div>
              <div className="pub-details">
                <h3 className="pub-title-text">
                  Optimizing Urban Logistics Hub Locations Under Uncertainty: A Comparative Study of MCDM Methods
                </h3>
                <div className="pub-journal">
                  Computers &amp; Industrial Engineering &bull; Elsevier (SCI, Q1, IF: 7.9)
                </div>
                <div className="pub-meta-tags">
                  Çetinkaya, C. &bull; Urban Logistics Networks &bull; Analytic Hierarchy Process
                </div>
              </div>
              <Link href="/en/publications" className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }}>
                Details &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Articles & Blog Preview ================= */}
      <section className="section" aria-labelledby="sec-home-blog-title">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-label">Insights &amp; Editorial</span>
              <h2 id="sec-home-blog-title" className="section-title">Latest Articles &amp; Editorial Notes</h2>
              <p className="section-desc">
                Thought pieces on educational technology, learning analytics, Industry 4.0, and university-industry synergy.
              </p>
            </div>
            <Link href="/en/articles" className="btn btn-secondary">
              Browse All Articles &rarr;
            </Link>
          </div>

          <div className="blog-cards-grid" style={{ marginBottom: 0 }}>
            {recentArticles.map((art) => (
              <article key={art.id} className="blog-post-card">
                <div className="blog-post-card-media">
                  <img src={art.image} alt={art.titleEn || art.title} loading="lazy" />
                </div>
                <div className="blog-post-card-body">
                  <div className="blog-meta-top">
                    <span className="blog-category-badge">{art.categoryEn || art.category}</span>
                    <span>
                      <i className="far fa-clock"></i> {art.readTimeEn || art.readTime}
                    </span>
                  </div>
                  <h3 className="blog-card-title">{art.titleEn || art.title}</h3>
                  <p className="blog-card-excerpt">
                    {art.excerptEn || art.excerpt}
                  </p>
                  <div className="blog-card-footer">
                    <span>
                      <i className="far fa-calendar-alt"></i> {art.dateEn || art.date}
                    </span>
                    <Link href={`/en/articles#${art.slugEn || art.slug}`} className="blog-read-btn">
                      Read Article <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
