'use client';

import React, { useState, useMemo, useEffect } from 'react';
import publicationsData from '@/data/publications.json';

interface Publication {
  id: string;
  category: string;
  year: string;
  typeTag?: string;
  typeTagEn?: string;
  indexPill?: string;
  scope?: string;
  scopeEn?: string;
  title: string;
  titleEn?: string;
  journal?: string;
  journalEn?: string;
  authors?: string;
  doi?: string;
  url?: string;
}

const ITEMS_PER_PAGE = 10;

export default function EnglishPublicationsPage() {
  const publications = publicationsData as Publication[];

  const [filterCategory, setFilterCategory] = useState<'all' | 'makale' | 'bildiri'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const counts = useMemo(() => {
    return {
      all: publications.length,
      makale: publications.filter((p) => p.category === 'makale').length,
      bildiri: publications.filter((p) => p.category === 'bildiri').length,
    };
  }, [publications]);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return publications.filter((pub) => {
      const matchesCategory = filterCategory === 'all' || pub.category === filterCategory;
      const title = pub.titleEn || pub.title;
      const journal = pub.journalEn || pub.journal;
      const matchesSearch =
        !q ||
        title.toLowerCase().includes(q) ||
        (journal && journal.toLowerCase().includes(q)) ||
        (pub.authors && pub.authors.toLowerCase().includes(q)) ||
        (pub.year && pub.year.includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [publications, filterCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPublications.length / ITEMS_PER_PAGE) || 1;
  const paginatedPubs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPublications.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPublications, currentPage]);

  useEffect(() => {
    const tiltWraps = document.querySelectorAll<HTMLElement>('.book-cover-wrap[data-tilt="true"]');
    const cleanups: (() => void)[] = [];

    tiltWraps.forEach((wrap) => {
      const book = wrap.querySelector<HTMLElement>('.book-3d');
      const shadow = wrap.querySelector<HTMLElement>('.book-shadow');
      if (!book) return;

      let isHovering = false;
      let targetRotY = -12;
      let targetRotX = 4;
      let currentRotY = -12;
      let currentRotX = 4;
      let animId: number | null = null;

      const onEnter = () => {
        isHovering = true;
        book.style.transition = 'none';
        if (shadow) shadow.style.transition = 'none';
        if (!animId) animId = requestAnimationFrame(render);
      };

      const onMove = (e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        targetRotY = (1 - x) * 66 - 38;
        targetRotX = (0.5 - y) * 16 + 4;
      };

      const onLeave = () => {
        isHovering = false;
        book.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
        if (shadow) shadow.style.transition = 'all 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
        book.style.transform = '';
        if (shadow) {
          shadow.style.transform = '';
          shadow.style.opacity = '';
        }
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      };

      function render() {
        if (!isHovering) return;
        currentRotY += (targetRotY - currentRotY) * 0.12;
        currentRotX += (targetRotX - currentRotX) * 0.12;
        book!.style.transform = `rotateY(${currentRotY.toFixed(2)}deg) rotateX(${currentRotX.toFixed(2)}deg) translateY(-8px)`;
        if (shadow) {
          const shadowShiftX = (-currentRotY * 0.5).toFixed(1);
          shadow.style.transform = `rotateX(75deg) translateX(${shadowShiftX}px) translateY(12px) scale(0.92)`;
          shadow.style.opacity = '0.55';
        }
        animId = requestAnimationFrame(render);
      }

      wrap.addEventListener('mouseenter', onEnter);
      wrap.addEventListener('mousemove', onMove);
      wrap.addEventListener('mouseleave', onLeave);

      cleanups.push(() => {
        wrap.removeEventListener('mouseenter', onEnter);
        wrap.removeEventListener('mousemove', onMove);
        wrap.removeEventListener('mouseleave', onLeave);
        if (animId) cancelAnimationFrame(animId);
      });
    });

    return () => {
      cleanups.forEach((c) => c());
    };
  }, []);

  const handleCategoryChange = (cat: 'all' | 'makale' | 'bildiri') => {
    setFilterCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <main className="section">
      <div className="container">
        <div
          className="section-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div>
            <span className="section-label">Scientific Literature &amp; Research</span>
            <h1 className="section-title">Academic Publications &amp; Books</h1>
            <p className="section-desc">
              Academic books, international/national peer-reviewed journal articles, and international congress
              proceedings authored by Prof. Dr. Cihan Çetinkaya.
            </p>
          </div>
        </div>

        {/* ================= Published Academic Books ================= */}
        <section className="books-section" aria-labelledby="sec-books-title">
          <div className="sub-section-header" style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
              <span
                className="badge"
                style={{
                  backgroundColor: 'var(--oxford-blue)',
                  color: '#ffffff',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}
              >
                AUTHORED VOLUMES
              </span>
              <h2
                id="sec-books-title"
                style={{ fontSize: '1.55rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}
              >
                Published Academic Books
              </h2>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              Academic reference volumes and monographs published in supply chain optimization, green logistics, and
              information technology.
            </p>
          </div>

          <div className="books-grid">
            {/* Book 1 (2020): Green Logistics */}
            <article className="book-card" tabIndex={0}>
              <div className="book-cover-wrap" data-tilt="true">
                <span className="book-year-badge">
                  <i className="fas fa-calendar-alt" aria-hidden="true"></i> 2020
                </span>
                <div className="book-3d-scene">
                  <a
                    href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-3d-wrapper"
                    aria-label="Inspect book: Green Logistics and Supply Chain Management"
                  >
                    <div className="book-3d book-green">
                      <div className="book-face book-front">
                        <img
                          src="/assets/img/yesil-lojistik-ve-tedarik-zinciri-yonetimi.webp"
                          alt="Green Logistics and Supply Chain Management Book Cover"
                          loading="lazy"
                        />
                        <div className="book-spine-crease"></div>
                        <div className="book-sheen"></div>
                      </div>
                      <div className="book-face book-pages-right"></div>
                      <div className="book-face book-pages-top"></div>
                      <div className="book-face book-pages-bottom"></div>
                      <div className="book-face book-spine">
                        <span className="book-spine-text">GREEN LOGISTICS &amp; SUPPLY CHAIN</span>
                      </div>
                      <div className="book-face book-back"></div>
                    </div>
                    <div className="book-shadow"></div>
                  </a>
                </div>
              </div>

              <div className="book-body">
                <span className="book-tag">Sustainability &amp; Network Design</span>
                <h3 className="book-title">
                  <a
                    href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-title-link"
                  >
                    Green Logistics and Supply Chain Management <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                  </a>
                </h3>

                <div className="book-authors">
                  <strong>Authors:</strong> Prof. Dr. Eren Özceylan, <strong>Prof. Dr. Cihan Çetinkaya</strong>, Dr.
                  İbrahim Halil Korkmaz, Prof. Dr. Turan Paksoy
                </div>

                <div className="book-meta-list">
                  <span className="book-meta-item">
                    <i className="fas fa-book-open" aria-hidden="true"></i> Publisher:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      İdeal Kültür Publishing <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                    </a>
                  </span>
                  <span className="book-meta-item">
                    <i className="fas fa-barcode" aria-hidden="true"></i> ISBN:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      978-605-69970-8-2 <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                    </a>
                  </span>
                </div>

                <p className="book-desc">
                  A scientific monograph synthesizing green supplier selection, closed-loop network design, reverse
                  logistics, and carbon reduction mathematical programming models to minimize environmental footprints in
                  supply networks.
                </p>

                <div className="book-topics-wrapper">
                  <div className="book-topics-title">
                    <i className="fas fa-tags" aria-hidden="true"></i> Core Research Domains &amp; Topics
                  </div>
                  <div className="book-topics">
                    <span className="book-topic-pill">Green Supply Chain</span>
                    <span className="book-topic-pill">Reverse Logistics</span>
                    <span className="book-topic-pill">Closed-Loop Networks</span>
                    <span className="book-topic-pill">Eco-Optimization</span>
                    <span className="book-topic-pill">Mathematical Modeling</span>
                    <span className="book-topic-pill">Sustainability</span>
                  </div>
                </div>

                <div className="book-actions">
                  <a
                    href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-action-btn"
                  >
                    <span>Publisher View &amp; Order</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>

            {/* Book 2 (2017): Logistics Information Systems */}
            <article className="book-card" tabIndex={0}>
              <div className="book-cover-wrap" data-tilt="true">
                <span className="book-year-badge">
                  <i className="fas fa-calendar-alt" aria-hidden="true"></i> 2017
                </span>
                <div className="book-3d-scene">
                  <a
                    href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-3d-wrapper"
                    aria-label="Inspect book: Logistics Information Systems and Technologies"
                  >
                    <div className="book-3d book-blue">
                      <div className="book-face book-front">
                        <img
                          src="/assets/img/lojistik-bilgi-sistemleri-ve-teknolojileri.webp"
                          alt="Logistics Information Systems and Technologies Book Cover"
                          loading="lazy"
                        />
                        <div className="book-spine-crease"></div>
                        <div className="book-sheen"></div>
                      </div>
                      <div className="book-face book-pages-right"></div>
                      <div className="book-face book-pages-top"></div>
                      <div className="book-face book-pages-bottom"></div>
                      <div className="book-face book-spine">
                        <span className="book-spine-text">LOGISTICS INFORMATION SYSTEMS</span>
                      </div>
                      <div className="book-face book-back"></div>
                    </div>
                    <div className="book-shadow"></div>
                  </a>
                </div>
              </div>

              <div className="book-body">
                <span className="book-tag">Foundational Reference Text</span>
                <h3 className="book-title">
                  <a
                    href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-title-link"
                  >
                    Logistics Information Systems and Technologies <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                  </a>
                </h3>

                <div className="book-authors">
                  <strong>Authors:</strong> Dr. Ayşenur Uslu, Dr. Neslihan Demirel, Prof. Dr. Eren Özceylan,{' '}
                  <strong>Prof. Dr. Cihan Çetinkaya</strong>
                </div>

                <div className="book-meta-list">
                  <span className="book-meta-item">
                    <i className="fas fa-book-open" aria-hidden="true"></i> Publisher:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      İdeal Kültür Publishing <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                    </a>
                  </span>
                  <span className="book-meta-item">
                    <i className="fas fa-barcode" aria-hidden="true"></i> ISBN:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      978-605-5729-55-4 <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                    </a>
                  </span>
                </div>

                <p className="book-desc">
                  A comprehensive text surveying enterprise information architectures, ERP integration, Warehouse
                  Management Systems (WMS), Transportation Management Systems (TMS), and Geographic Information Systems
                  (GIS) deployed across multi-tier logistics decision levels.
                </p>

                <div className="book-topics-wrapper">
                  <div className="book-topics-title">
                    <i className="fas fa-tags" aria-hidden="true"></i> Core Research Domains &amp; Topics
                  </div>
                  <div className="book-topics">
                    <span className="book-topic-pill">ERP &amp; Enterprise Systems</span>
                    <span className="book-topic-pill">Warehouse Management (WMS)</span>
                    <span className="book-topic-pill">Fleet Routing (TMS)</span>
                    <span className="book-topic-pill">Geographic Info Systems (GIS)</span>
                    <span className="book-topic-pill">Decision Support Systems</span>
                    <span className="book-topic-pill">IT Infrastructures</span>
                  </div>
                </div>

                <div className="book-actions">
                  <a
                    href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-action-btn"
                  >
                    <span>Publisher View &amp; Order</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ================= Articles & Conference Proceedings ================= */}
        <section style={{ marginTop: '50px' }}>
          <div className="sub-section-header" style={{ marginBottom: '24px' }}>
            <span
              className="badge"
              style={{
                backgroundColor: 'var(--oxford-blue)',
                color: '#ffffff',
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
            >
              SCIENTIFIC LITERATURE
            </span>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 700, margin: '8px 0 0', color: 'var(--text-main)' }}>
              Peer-Reviewed Articles &amp; Conference Papers ({publications.length})
            </h2>
          </div>

          {/* Filter Toolbar */}
          <div className="pub-filter-toolbar">
            <div className="pub-filter-tabs" role="tablist" aria-label="Filter Publications">
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                <i className="fas fa-layer-group" aria-hidden="true"></i> All Publications{' '}
                <span className="pub-count-badge">{counts.all}</span>
              </button>
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'makale' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('makale')}
              >
                <i className="fas fa-file-alt" aria-hidden="true"></i> Journal Articles{' '}
                <span className="pub-count-badge">{counts.makale}</span>
              </button>
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'bildiri' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('bildiri')}
              >
                <i className="fas fa-microphone-alt" aria-hidden="true"></i> Conference Papers{' '}
                <span className="pub-count-badge">{counts.bildiri}</span>
              </button>
            </div>

            <div className="pub-search-box">
              <i className="fas fa-search pub-search-icon" aria-hidden="true"></i>
              <input
                type="text"
                id="pub-search-input"
                className="pub-search-field"
                placeholder="Search by publication title, journal, author, or year..."
                aria-label="Search Publications"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  id="pub-search-clear"
                  className="pub-search-clear"
                  style={{ display: 'block' }}
                  title="Clear Search"
                  aria-label="Clear Search"
                  onClick={() => handleSearchChange('')}
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          {/* Publications List (10 per page) */}
          <div className="pub-list" id="pub-list-container">
            {paginatedPubs.map((pub, idx) => (
              <article key={pub.id || idx} className="pub-entry" data-category={pub.category} data-year={pub.year}>
                <div className="pub-year-badge">{pub.year}</div>
                <div className="pub-details">
                  <div className="pub-meta-top">
                    <span className={`pub-type-tag ${pub.category}`}>
                      <i
                        className={pub.category === 'makale' ? 'fas fa-file-alt' : 'fas fa-microphone-alt'}
                        aria-hidden="true"
                        style={{ marginRight: '4px' }}
                      ></i>
                      {pub.typeTagEn || pub.typeTag || (pub.category === 'makale' ? 'Journal Article' : 'Conference Paper')}
                    </span>
                    {pub.indexPill && (
                      <span className="pub-index-pill">
                        <i className="fas fa-award" aria-hidden="true" style={{ marginRight: '4px' }}></i>
                        {pub.indexPill}
                      </span>
                    )}
                    {pub.scopeEn && <span className="pub-scope-pill">&bull; {pub.scopeEn}</span>}
                  </div>

                  <h3 className="pub-title-text">{pub.titleEn || pub.title}</h3>

                  {(pub.journalEn || pub.journal) && (
                    <div className="pub-journal-meta">
                      <span className="pub-journal-name">
                        <i className="fas fa-book-reader" aria-hidden="true" style={{ marginRight: '4px' }}></i>
                        {pub.journalEn || pub.journal}
                      </span>
                    </div>
                  )}

                  {pub.authors && (
                    <div className="pub-authors">
                      <strong>Authors:</strong> {pub.authors}
                    </div>
                  )}

                  {(pub.doi || pub.url) && (
                    <div style={{ marginTop: '10px' }}>
                      <a
                        href={pub.doi ? (pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`) : pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      >
                        <i className="fas fa-external-link-alt"></i> View Paper / DOI
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}

            {paginatedPubs.length === 0 && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: 'var(--text-muted)',
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-line)',
                }}
              >
                <i className="fas fa-search" style={{ fontSize: '2.5rem', marginBottom: '14px', opacity: 0.4 }}></i>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>No Publications Match Your Criteria</h3>
                <p style={{ fontSize: '0.9rem', margin: 0 }}>
                  Please try adjusting your search terms or filters.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pub-pagination-wrapper">
              <div className="pub-pagination-info" id="pub-page-info">
                Page {currentPage} of {totalPages} (Total {filteredPublications.length} publications)
              </div>
              <div className="pub-pagination-controls" id="pub-pagination-nav" role="navigation" aria-label="Publication Pages">
                <button
                  type="button"
                  className="pub-page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous Page"
                >
                  &larr; Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    return (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 2 && page <= currentPage + 2)
                    );
                  })
                  .map((page, index, arr) => {
                    const prev = arr[index - 1];
                    return (
                      <React.Fragment key={page}>
                        {prev && page - prev > 1 && <span style={{ padding: '0 6px', color: 'var(--text-muted)' }}>...</span>}
                        <button
                          type="button"
                          className={`pub-page-btn ${currentPage === page ? 'active' : ''}`}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}

                <button
                  type="button"
                  className="pub-page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next Page"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Academic Profile Links Strip */}
        <div
          style={{
            marginTop: '48px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-line)',
            borderRadius: 'var(--radius-sm)',
            padding: '28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem' }}>Academic Profile &amp; Citation Indices</h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Follow verified scholarly citation indices, impact metrics, and journal papers across major repositories.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="https://scholar.google.com.tr/citations?user=f1uQ76EAAAAJ&hl=tr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Google Scholar &nearr;
            </a>
            <a
              href="https://www.webofscience.com/wos/author/record/32283733"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Web of Science &nearr;
            </a>
            <a
              href="https://orcid.org/0000-0002-5899-8438"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              ORCID &nearr;
            </a>
            <a
              href="https://akademik.yok.gov.tr/AkademikArama/AkademisyenGorevOgrenimBilgileri?islem=direct&authorId=9AA4966AE5F8FD6B"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              YÖK Academic &nearr;
            </a>
          </div>
        </div>

        {/* University & Campus Showcase */}
        <div
          className="campus-showcase-box"
          style={{
            marginTop: '32px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-line)',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'center',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div style={{ padding: '36px' }}>
            <span className="section-label">Academic Institution</span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Adana Alparslan Türkeş Science and Technology University</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '20px' }}>
              Positioned at the epicenter of university-industry collaborations and digital transformation programs,
              hosting strategic nationwide research projects.
            </p>
            <a href="https://atu.edu.tr/#!/iletisim/0/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
              Campus Contact Details &rarr;
            </a>
          </div>
          <div style={{ height: '100%', minHeight: '240px' }}>
            <img
              src="/assets/img/adana-alparslan-turkes-bilim-ve-teknoloji-universitesi.webp"
              alt="Adana Alparslan Türkeş Science and Technology University"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
