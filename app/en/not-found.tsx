import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Prof. Dr. Cihan Çetinkaya',
  description:
    'The requested page could not be found. Return to the official academic portal of Prof. Dr. Cihan Çetinkaya or explore publications, courses, research, and contact information.',
};

export default function EnglishNotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="error-page-wrapper">
          <div className="error-hero-box">
            <div className="error-code-badge">
              <i className="fas fa-exclamation-triangle" aria-hidden="true"></i>
              <span>PAGE NOT FOUND &bull; ERROR 404</span>
            </div>

            <div className="error-number-display" aria-hidden="true">
              <span>4</span>
              <span className="error-icon-accent">
                <i className="fas fa-compass"></i>
              </span>
              <span>4</span>
            </div>

            <h1 className="error-title">Page Not Found</h1>

            <p className="error-desc">
              The page you are looking for might have been moved, renamed, or is temporarily unavailable. Please verify
              the URL or explore the primary academic and research sections below.
            </p>

            <div className="error-actions">
              <Link href="/en" className="btn btn-primary">
                <i className="fas fa-home" style={{ marginRight: '8px' }} aria-hidden="true"></i> Return to Home
              </Link>
              <Link href="/en/contact" className="btn btn-secondary">
                <i className="fas fa-envelope" style={{ marginRight: '8px' }} aria-hidden="true"></i> Contact Us
              </Link>
            </div>
          </div>

          {/* Quick Access Navigation Cards */}
          <div className="error-quicklinks-section">
            <div className="error-quicklinks-title">Key Academic &amp; Research Sections</div>
            <div className="error-quicklinks-grid">
              <Link href="/en/about" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-user-tie"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Biography &amp; Career</h4>
                  <p>Academic background, institutional roles &amp; advisory experience</p>
                </div>
              </Link>

              <Link href="/en/publications" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-book"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Academic Publications</h4>
                  <p>100+ SCI/Scopus journal papers, authored books &amp; proceedings</p>
                </div>
              </Link>

              <Link href="/en/courses" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Course Materials</h4>
                  <p>Undergraduate, Master&apos;s &amp; Ph.D. course lecture syllabi</p>
                </div>
              </Link>

              <Link href="/en/activities" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-briefcase"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Corporate Activities</h4>
                  <p>Digital maturity, Industry 4.0 &amp; Power BI advisory solutions</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
