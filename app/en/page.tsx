import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import articlesData from '@/data/articles.json';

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
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="https://scholar.google.com/citations?user=ra4B_88AAAAJ&hl=tr&oi=ao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn scholar"
                  title="Google Scholar"
                  aria-label="Google Scholar"
                >
                  <i className="fas fa-graduation-cap"></i>
                </a>
                <a
                  href="https://www.researchgate.net/profile/Cihan-Cetinkaya-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn researchgate"
                  title="ResearchGate Profile"
                  aria-label="ResearchGate Profile"
                >
                  <i className="fab fa-researchgate"></i>
                </a>
                <a
                  href="https://www.webofscience.com/wos/author/record/53839410"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn wos"
                  title="Web of Science Profile"
                  aria-label="Web of Science Profile"
                >
                  <i className="fas fa-certificate"></i>
                </a>
                <a
                  href="https://orcid.org/0000-0002-5899-8438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn orcid"
                  title="ORCID Researcher Profile"
                  aria-label="ORCID Researcher Profile"
                >
                  <i className="fab fa-orcid"></i>
                </a>
                <a
                  href="mailto:ccetinkaya@atu.edu.tr"
                  className="hero-social-btn mail"
                  title="Send Email (ccetinkaya@atu.edu.tr)"
                  aria-label="Send Email (ccetinkaya@atu.edu.tr)"
                >
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Key Metrics ================= */}
      <section className="metrics-strip" aria-label="Key Performance Indicators">
        <div className="container metrics-grid">
          <div className="metric-item">
            <div className="metric-icon-badge" aria-hidden="true">
              <i className="fas fa-handshake"></i>
            </div>
            <div className="metric-number">
              25<span className="metric-suffix">+</span>
            </div>
            <div className="metric-label">Industrial &amp; Corporate Projects</div>
          </div>
          <div className="metric-item">
            <div className="metric-icon-badge" aria-hidden="true">
              <i className="fas fa-book-open"></i>
            </div>
            <div className="metric-number">
              100<span className="metric-suffix">+</span>
            </div>
            <div className="metric-label">International &amp; National Publications</div>
          </div>
          <div className="metric-item">
            <div className="metric-icon-badge" aria-hidden="true">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="metric-number">
              12<span className="metric-suffix">+</span>
            </div>
            <div className="metric-label">Years of Academic Tenure</div>
          </div>
          <div className="metric-item">
            <div className="metric-icon-badge" aria-hidden="true">
              <i className="fas fa-award"></i>
            </div>
            <div className="metric-number metric-badge-special">TBD</div>
            <div className="metric-label">National Informatics Excellence Award</div>
          </div>
        </div>
      </section>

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
