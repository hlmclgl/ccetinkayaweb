import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Corporate Activities, Advisory & Training | Prof. Dr. Cihan Çetinkaya',
  description:
    'Prof. Dr. Cihan Çetinkaya corporate activities and advisory services. Power BI business intelligence, supply chain optimization, AI for executives, TÜBİTAK DDX digital maturity assessment, and Industry 4.0 solutions.',
};

export default function EnglishActivitiesPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Strategic Capabilities &amp; Solutions</span>
          <h1 className="section-title">Corporate Activities, Advisory &amp; Executive Training</h1>
          <p className="section-desc">
            Advisory services that decouple enterprise strategic and operational decisions from guesswork, grounding them
            in rigorous, measurable, and mathematical frameworks.
          </p>
        </div>

        {/* 6 Kurumsal Faaliyet Alanı (Görsel Kapaklı) */}
        <div className="grid-services" style={{ marginBottom: '60px' }}>
          {/* 1. Power BI */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Lukas Blazek.webp" alt="Data Analytics and Business Intelligence (Power BI)" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">BI &amp; Reporting</div>
              <h2 className="service-title">Data Analytics and Business Intelligence (Power BI)</h2>
              <p className="service-desc">
                Unifying fragmented enterprise ERP, CRM, and shop-floor data into high-performance executive dashboards
                providing real-time strategic decision insights.
              </p>
              <ul className="service-features">
                <li>Data warehouse architecture and advanced DAX modeling</li>
                <li>Sales, manufacturing, and financial KPI governance</li>
                <li>Tailored hands-on Power BI training for internal teams</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>

          {/* 2. Yapay Zeka */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Igor Omilaev.webp" alt="Artificial Intelligence for Executives" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Strategic Technology</div>
              <h2 className="service-title">Artificial Intelligence for Executives</h2>
              <p className="service-desc">
                Integrating generative AI, machine learning algorithms, and intelligent analytics directly into enterprise
                executive decision-making workflows.
              </p>
              <ul className="service-features">
                <li>Custom enterprise AI and LLM use-case architecture</li>
                <li>Seamless workflow adaptation of predictive AI tools</li>
                <li>C-Level tech investment and strategic innovation advisory</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>

          {/* 3. Tedarik Zinciri */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by CHUTTERSNAP.webp" alt="Supply Chain Optimization" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Logistics &amp; Network Design</div>
              <h2 className="service-title">Supply Chain Optimization</h2>
              <p className="service-desc">
                Mathematically modeling end-to-end logistics networks to minimize inventory holding, transportation, and
                warehousing costs while boosting service levels.
              </p>
              <ul className="service-features">
                <li>Logistics hub and warehouse facility location optimization</li>
                <li>Distribution network and vehicle routing problem (VRP) solving</li>
                <li>Sustainable green supply chain and carbon reduction models</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>

          {/* 4. Dijital Olgunluk Analizi */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Homa Appliances.webp" alt="Digital Maturity Assessment" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Transformation Framework</div>
              <h2 className="service-title">Digital Maturity Assessment (TÜBİTAK DDX)</h2>
              <p className="service-desc">
                Evaluating current industrial technological capabilities under the TÜBİTAK DDX model and international
                standards, architecting a prioritized transformation roadmap.
              </p>
              <ul className="service-features">
                <li>Objective digital maturity scoring across business processes</li>
                <li>Prioritized tech investment and digitalization roadmaps</li>
                <li>Incentive, grant, and public R&amp;D fund alignment</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>

          {/* 5. Sanayi 4.0 */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Homa Appliances (1).webp" alt="Industry 4.0 Integration" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Smart Manufacturing</div>
              <h2 className="service-title">Industry 4.0 Integration</h2>
              <p className="service-desc">
                Transforming legacy shop floors into cyber-physical production systems equipped with automated telemetry,
                prescriptive algorithms, and predictive intelligence.
              </p>
              <ul className="service-features">
                <li>Industrial IoT architecture and edge sensor data integration</li>
                <li>Predictive maintenance and machine downtime analytics</li>
                <li>Financial and operational feasibility reporting</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>

          {/* 6. Kurumsal Eğitim & Mentörlük */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Kenny Eliason.webp" alt="Executive Mentoring & Corporate Training" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Executive Growth</div>
              <h2 className="service-title">Executive Mentoring &amp; Corporate Training</h2>
              <p className="service-desc">
                Immersive decision-science workshops, data-driven management seminars, and strategic coaching tailored for
                C-suite leaders, plant managers, and analytics specialists.
              </p>
              <ul className="service-features">
                <li>Hands-on workshops using real-life corporate cases</li>
                <li>Multi-criteria decision simulations and stress-testing</li>
                <li>One-on-one leadership and entrepreneur mentorship</li>
              </ul>
              <Link href="/en/contact" className="service-link">
                Inquire &amp; Request Proposal &rarr;
              </Link>
            </div>
          </article>
        </div>

        {/* Danışmanlık Metodolojisi */}
        <div className="methodology-box" style={{ marginBottom: '60px' }}>
          <span className="section-label">Scientific Methodology</span>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>4-Stage Advisory Lifecycle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '680px' }}>
            We implement a fully transparent, quantifiable, and culturally cohesive roadmap from initial diagnostic to final
            handover.
          </p>

          <div className="methodology-steps">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3 className="step-title">Diagnostic &amp; Data Audit</h3>
              <p className="step-desc">
                Thorough audit of existing processes, cataloging data sources, and analytically mapping structural bottlenecks.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <h3 className="step-title">Model Architecture</h3>
              <p className="step-desc">
                Custom mathematical formulation of multi-criteria decision matrices and algorithmic optimization models.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <h3 className="step-title">Pilot Validation</h3>
              <p className="step-desc">
                Stress-testing models within controlled pilot departments, tuning parameters, and iteratively refining workflows.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">04</div>
              <h3 className="step-title">Scale &amp; Capability Transfer</h3>
              <p className="step-desc">
                Full-scale enterprise roll-out, coaching internal champion teams, and establishing continuous tracking telemetry.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Büyük & Hareketli Referanslar (Marquee) ================= */}
      <section className="section partners-marquee-section" aria-labelledby="sec-partners-title">
        <div className="container text-center">
          <div className="partners-header">
            <div className="partners-badge">
              <span className="partners-pulse-dot" aria-hidden="true"></span>
              <span>INDUSTRY &amp; ACADEMIC PARTNERSHIPS</span>
            </div>
            <h2 id="sec-partners-title" className="partners-main-title">
              Corporate References &amp; Strategic Partners
            </h2>
            <p className="partners-lead-desc">
              Distinguished industrial corporations and public entities with whom we co-create value in digital
              transformation, big data analytics, supply chain optimization, and decision support systems.
            </p>
          </div>
        </div>

        <div className="marquee-container" aria-label="Partner institutions sliding marquee">
          <div className="marquee-track">
            {/* 1. TBD */}
            <div className="partner-card" title="Turkish Informatics Association">
              <div className="partner-card-media">
                <img src="/assets/img/TBD_Logo_256x256.webp" alt="Turkish Informatics Association (TBD)" loading="lazy" />
              </div>
            </div>

            {/* 2. TEMSA */}
            <div className="partner-card" title="TEMSA Global Transportation Solutions">
              <div className="partner-card-media">
                <img src="/assets/img/temsa-logo.webp" alt="TEMSA Transportation" loading="lazy" />
              </div>
            </div>

            {/* 3. MORVEN */}
            <div className="partner-card" title="Morven - Decision Support & ERP Systems">
              <div className="partner-card-media">
                <img src="/assets/img/morven-logo-black.webp" alt="Morven" loading="lazy" />
              </div>
            </div>

            {/* 4. ŞÖLEN */}
            <div className="partner-card" title="Şölen Manufacturing - Supply Chain Analytics">
              <div className="partner-card-media">
                <img src="/assets/img/solen-logo.webp" alt="Şölen" loading="lazy" />
              </div>
            </div>

            {/* 5. ALTEK */}
            <div className="partner-card" title="Altek Industrial">
              <div className="partner-card-media">
                <img src="/assets/img/altek-logo.webp" alt="Altek Industrial" loading="lazy" />
              </div>
            </div>

            {/* 6. SEYTİM */}
            <div className="partner-card" title="SEYTİM - Seyhan Technology & Innovation Center">
              <div className="partner-card-media">
                <img
                  src="/assets/img/seytim-logo-transparent.webp"
                  alt="SEYTİM Technology & Innovation Center"
                  loading="lazy"
                />
              </div>
            </div>

            {/* ========== Seamless Loop Duplicate ========== */}
            <div className="partner-card" title="Turkish Informatics Association" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/TBD_Logo_256x256.webp" alt="Turkish Informatics Association (TBD)" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="TEMSA Global Transportation Solutions" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/temsa-logo.webp" alt="TEMSA Transportation" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="Morven - Decision Support & ERP Systems" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/morven-logo-black.webp" alt="Morven" loading="lazy" />
              </div>
            </div>

            <div
              className="partner-card"
              title="Şölen Manufacturing - Supply Chain Analytics"
              aria-hidden="true"
            >
              <div className="partner-card-media">
                <img src="/assets/img/solen-logo.webp" alt="Şölen" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="Altek Industrial" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/altek-logo.webp" alt="Altek Industrial" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="SEYTİM - Seyhan Technology & Innovation Center" aria-hidden="true">
              <div className="partner-card-media">
                <img
                  src="/assets/img/seytim-logo-transparent.webp"
                  alt="SEYTİM Technology & Innovation Center"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= Premium Corporate Trust & Competency Showcase ================= */}
        <div className="container">
          <div className="partners-premium-showcase">
            {/* 1. Industrial Advisory */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-briefcase" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Track Record</span>
                <h4 className="premium-trust-title">15+ Years Industrial Advisory</h4>
                <p className="premium-trust-desc">Strategic Decision &amp; Operational Transformation</p>
              </div>
            </div>

            {/* 2. Mathematical Modeling */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-project-diagram" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Analytical Rigor</span>
                <h4 className="premium-trust-title">Mathematical Modeling &amp; Optimization</h4>
                <p className="premium-trust-desc">Multi-Criteria Decision Making &amp; Algorithms</p>
              </div>
            </div>

            {/* 3. Award-Winning Models */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-award" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">TÜBİTAK DDX &amp; TBD</span>
                <h4 className="premium-trust-title">Award-Winning Digital Transformation Models</h4>
                <p className="premium-trust-desc">National Informatics &amp; Digital Maturity Accreditation</p>
              </div>
            </div>

            {/* 4. Public & Private Partnerships */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-handshake" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Integrated Ecosystem</span>
                <h4 className="premium-trust-title">Public &amp; Private Sector Partnerships</h4>
                <p className="premium-trust-desc">University-Industry Joint Solution Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
