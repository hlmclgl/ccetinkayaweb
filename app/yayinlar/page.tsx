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

export default function PublicationsPage() {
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
      const matchesSearch =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        (pub.journal && pub.journal.toLowerCase().includes(q)) ||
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
            <span className="section-label">Bilimsel Literatür &amp; Araştırmalar</span>
            <h1 className="section-title">Akademik Yayınlar ve Kitaplar</h1>
            <p className="section-desc">
              Prof. Dr. Cihan Çetinkaya&apos;nın yayımlanan akademik kitapları, uluslararası/ulusal indeksli hakemli makaleleri
              ile uluslararası/ulusal kongre bildirileri ve araştırma arşivi.
            </p>
          </div>
        </div>

        {/* ================= Yayımlanan Akademik Kitaplar Bölümü ================= */}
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
                TELİF ESERLER
              </span>
              <h2
                id="sec-books-title"
                style={{ fontSize: '1.55rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}
              >
                Yayımlanan Akademik Kitaplar
              </h2>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              Tedarik zinciri optimizasyonu, yeşil lojistik ve bilgi teknolojileri alanlarında literatüre kazandırılmış
              akademik başvuru kitapları.
            </p>
          </div>

          <div className="books-grid">
            {/* 1. Kitap (2020 Güncel): Yeşil Lojistik ve Tedarik Zinciri Yönetimi */}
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
                    aria-label="Yeşil Lojistik ve Tedarik Zinciri Yönetimi kitabını incele"
                  >
                    <div className="book-3d book-green">
                      {/* Ön Kapak */}
                      <div className="book-face book-front">
                        <img
                          src="/assets/img/yesil-lojistik-ve-tedarik-zinciri-yonetimi.webp"
                          alt="Yeşil Lojistik ve Tedarik Zinciri Yönetimi Kitap Kapağı"
                          loading="lazy"
                        />
                        <div className="book-spine-crease"></div>
                        <div className="book-sheen"></div>
                      </div>
                      {/* Sayfalar */}
                      <div className="book-face book-pages-right"></div>
                      <div className="book-face book-pages-top"></div>
                      <div className="book-face book-pages-bottom"></div>
                      {/* Sol Sırt */}
                      <div className="book-face book-spine">
                        <span className="book-spine-text">YEŞİL LOJİSTİK VE TEDARİK ZİNCİRİ YÖNETİMİ</span>
                      </div>
                      {/* Arka Kapak */}
                      <div className="book-face book-back"></div>
                    </div>
                    {/* 3D Zemin Gölgesi */}
                    <div className="book-shadow"></div>
                  </a>
                </div>
              </div>

              <div className="book-body">
                <span className="book-tag">Sürdürülebilirlik &amp; Ağ Tasarımı</span>
                <h3 className="book-title">
                  <a
                    href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-title-link"
                  >
                    Yeşil Lojistik ve Tedarik Zinciri Yönetimi <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                  </a>
                </h3>

                <div className="book-authors">
                  <strong>Yazarlar:</strong> Prof. Dr. Eren Özceylan, <strong>Prof. Dr. Cihan Çetinkaya</strong>, Dr.
                  İbrahim Halil Korkmaz, Prof. Dr. Turan Paksoy
                </div>

                <div className="book-meta-list">
                  <span className="book-meta-item">
                    <i className="fas fa-book-open" aria-hidden="true"></i> Yayınevi:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      İdeal Kültür Yayıncılık <i className="fas fa-external-link-alt" aria-hidden="true"></i>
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
                  Tedarik zinciri süreçlerinin ekolojik ayak izini minimize etmek için; yeşil tedarikçi seçimi, kapalı
                  devre lojistik ağ tasarımı, tersine lojistik ve karbon emisyonunu azaltan matematiksel modelleme
                  yaklaşımlarını bir araya getiren bilimsel monografi.
                </p>

                <div className="book-topics-wrapper">
                  <div className="book-topics-title">
                    <i className="fas fa-tags" aria-hidden="true"></i> Temel Araştırma Odakları &amp; Konular
                  </div>
                  <div className="book-topics">
                    <span className="book-topic-pill">Yeşil Tedarik Zinciri</span>
                    <span className="book-topic-pill">Tersine Lojistik</span>
                    <span className="book-topic-pill">Kapalı Devre Ağ Modelleri</span>
                    <span className="book-topic-pill">Ekolojik Optimizasyon</span>
                    <span className="book-topic-pill">Matematiksel Modelleme</span>
                    <span className="book-topic-pill">Sürdürülebilirlik</span>
                  </div>
                </div>

                <div className="book-actions">
                  <a
                    href="https://www.idealkultur.com/urun/yesil-lojistik-ve-tedarik-zinciri-yonetimi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-action-btn"
                  >
                    <span>Yayınevinde İncele &amp; Satın Al</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>

            {/* 2. Kitap (2017): Lojistik Bilgi Sistemleri ve Teknolojileri */}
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
                    aria-label="Lojistik Bilgi Sistemleri ve Teknolojileri kitabını incele"
                  >
                    <div className="book-3d book-blue">
                      {/* Ön Kapak */}
                      <div className="book-face book-front">
                        <img
                          src="/assets/img/lojistik-bilgi-sistemleri-ve-teknolojileri.webp"
                          alt="Lojistik Bilgi Sistemleri ve Teknolojileri Kitap Kapağı"
                          loading="lazy"
                        />
                        <div className="book-spine-crease"></div>
                        <div className="book-sheen"></div>
                      </div>
                      {/* Sayfalar */}
                      <div className="book-face book-pages-right"></div>
                      <div className="book-face book-pages-top"></div>
                      <div className="book-face book-pages-bottom"></div>
                      {/* Sol Sırt */}
                      <div className="book-face book-spine">
                        <span className="book-spine-text">LOJİSTİK BİLGİ SİSTEMLERİ VE TEKNOLOJİLERİ</span>
                      </div>
                      {/* Arka Kapak */}
                      <div className="book-face book-back"></div>
                    </div>
                    {/* 3D Zemin Gölgesi */}
                    <div className="book-shadow"></div>
                  </a>
                </div>
              </div>

              <div className="book-body">
                <span className="book-tag">Temel Kaynak Eser</span>
                <h3 className="book-title">
                  <a
                    href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-title-link"
                  >
                    Lojistik Bilgi Sistemleri ve Teknolojileri <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                  </a>
                </h3>

                <div className="book-authors">
                  <strong>Yazarlar:</strong> Dr. Ayşenur Uslu, Dr. Neslihan Demirel, Prof. Dr. Eren Özceylan,{' '}
                  <strong>Prof. Dr. Cihan Çetinkaya</strong>
                </div>

                <div className="book-meta-list">
                  <span className="book-meta-item">
                    <i className="fas fa-book-open" aria-hidden="true"></i> Yayınevi:{' '}
                    <a
                      href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-meta-link"
                    >
                      İdeal Kültür Yayıncılık <i className="fas fa-external-link-alt" aria-hidden="true"></i>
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
                  Lojistik ve tedarik zinciri operasyonlarında farklı karar kademelerinde yararlanılan bilişim
                  altyapılarını, ERP sistemlerini, Depo Yönetimi (WMS), Taşıma Yönetimi (TMS) ve Coğrafi Bilgi
                  Sistemlerini (CBS) kuramsal ve uygulamalı boyutlarıyla ele alan kapsamlı eser.
                </p>

                <div className="book-topics-wrapper">
                  <div className="book-topics-title">
                    <i className="fas fa-tags" aria-hidden="true"></i> Temel Araştırma Odakları &amp; Konular
                  </div>
                  <div className="book-topics">
                    <span className="book-topic-pill">ERP &amp; Kurumsal Sistemler</span>
                    <span className="book-topic-pill">Depo Yönetimi (WMS)</span>
                    <span className="book-topic-pill">Nakliye Yönetimi (TMS)</span>
                    <span className="book-topic-pill">Coğrafi Bilgi Sistemleri (CBS)</span>
                    <span className="book-topic-pill">Karar Destek Sistemleri</span>
                    <span className="book-topic-pill">Bilişim Teknolojileri</span>
                  </div>
                </div>

                <div className="book-actions">
                  <a
                    href="https://www.idealkultur.com/urun/lojistik-bilgi-sistemleri-ve-teknolojileri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book-action-btn"
                  >
                    <span>Yayınevinde İncele &amp; Satın Al</span>
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ================= Makaleler ve Bildiriler Bölümü ================= */}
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
              BİLİMSEL LİTERATÜR
            </span>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 700, margin: '8px 0 0', color: 'var(--text-main)' }}>
              Hakemli Makaleler ve Kongre Bildirileri ({publications.length})
            </h2>
          </div>

          {/* Filtre ve Arama Araç Çubuğu */}
          <div className="pub-filter-toolbar">
            <div className="pub-filter-tabs" role="tablist" aria-label="Yayın Filtreleme">
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                <i className="fas fa-layer-group" aria-hidden="true"></i> Tüm Yayınlar{' '}
                <span className="pub-count-badge">{counts.all}</span>
              </button>
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'makale' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('makale')}
              >
                <i className="fas fa-file-alt" aria-hidden="true"></i> Hakemli Makaleler{' '}
                <span className="pub-count-badge">{counts.makale}</span>
              </button>
              <button
                type="button"
                className={`pub-filter-btn ${filterCategory === 'bildiri' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('bildiri')}
              >
                <i className="fas fa-microphone-alt" aria-hidden="true"></i> Bildiriler{' '}
                <span className="pub-count-badge">{counts.bildiri}</span>
              </button>
            </div>

            <div className="pub-search-box">
              <i className="fas fa-search pub-search-icon" aria-hidden="true"></i>
              <input
                type="text"
                id="pub-search-input"
                className="pub-search-field"
                placeholder="Yayın adı, dergi, yazar veya yıl ara..."
                aria-label="Yayın Arama"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  id="pub-search-clear"
                  className="pub-search-clear"
                  style={{ display: 'block' }}
                  title="Aramayı Temizle"
                  aria-label="Aramayı Temizle"
                  onClick={() => handleSearchChange('')}
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          {/* Yayınlar Listesi (10 Yayın / Sayfa) */}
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
                      {pub.typeTag || (pub.category === 'makale' ? 'Özgün Makale' : 'Kongre Bildirisi')}
                    </span>
                    {pub.indexPill && (
                      <span className="pub-index-pill">
                        <i className="fas fa-award" aria-hidden="true" style={{ marginRight: '4px' }}></i>
                        {pub.indexPill}
                      </span>
                    )}
                    {pub.scope && <span className="pub-scope-pill">&bull; {pub.scope}</span>}
                  </div>

                  <h3 className="pub-title-text">{pub.title}</h3>

                  {pub.journal && (
                    <div className="pub-journal-meta">
                      <span className="pub-journal-name">
                        <i className="fas fa-book-reader" aria-hidden="true" style={{ marginRight: '4px' }}></i>
                        {pub.journal}
                      </span>
                    </div>
                  )}

                  {pub.authors && (
                    <div className="pub-authors">
                      <strong>Yazarlar:</strong> {pub.authors}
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
                        <i className="fas fa-external-link-alt"></i> Metne Git / DOI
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
                <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Aradığınız Kriterlere Uygun Yayın Bulunamadı</h3>
                <p style={{ fontSize: '0.9rem', margin: 0 }}>
                  Lütfen arama terimini değiştirerek tekrar deneyiniz.
                </p>
              </div>
            )}
          </div>

          {/* Sayfalama (Pagination: 10 Yayın / Sayfa) */}
          {totalPages > 1 && (
            <div className="pub-pagination-wrapper">
              <div className="pub-pagination-info" id="pub-page-info">
                Sayfa {currentPage} / {totalPages} (Toplam {filteredPublications.length} yayın)
              </div>
              <div className="pub-pagination-controls" id="pub-pagination-nav" role="navigation" aria-label="Yayın Sayfaları">
                <button
                  type="button"
                  className="pub-page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Önceki Sayfa"
                >
                  &larr; Önceki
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
                  aria-label="Sonraki Sayfa"
                >
                  Sonraki &rarr;
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Akademik Profil Bağlantıları Şeridi */}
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
            <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem' }}>Akademik Profil ve Atıf Dizinleri</h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Bilimsel yayın ve atıf metriklerini uluslararası akademik platformlardan güncel olarak takip edebilirsiniz.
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
              YÖK Akademik &nearr;
            </a>
          </div>
        </div>

        {/* Üniversite & Kampüs Görseli */}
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
            <span className="section-label">Akademik Kurum</span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '20px' }}>
              Üniversite-sanayi işbirliklerinin ve dijital dönüşüm projelerinin akademik merkezinde yer alan kurum,
              yenilikçi araştırma altyapısıyla uluslararası/ulusal çapta stratejik çalışmalara ev sahipliği yapmaktadır.
            </p>
            <a href="https://atu.edu.tr/#!/iletisim/0/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
              Kampüs İletişim Bilgileri &rarr;
            </a>
          </div>
          <div style={{ height: '100%', minHeight: '240px' }}>
            <img
              src="/assets/img/adana-alparslan-turkes-bilim-ve-teknoloji-universitesi.webp"
              alt="Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
