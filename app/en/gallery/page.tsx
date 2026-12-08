'use client';

import React, { useState } from 'react';

interface GalleryItem {
  id: number;
  category: 'konferans' | 'saha' | 'odul';
  layoutClass: 'bento-wide' | 'bento-tall' | 'bento-standard';
  src: string;
  alt: string;
  ariaLabel: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    category: 'saha',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_8d8118b224714eac8864f95650d40304_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Morven Digital Transformation Project',
    ariaLabel: 'Enlarge photo: Morven Digital Transformation Project',
  },
  {
    id: 2,
    category: 'odul',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_eecfb73f631647da8efe2376f15ea365_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - TÜBİTAK DDX Digital Transformation & AI',
    ariaLabel: 'Enlarge photo: TÜBİTAK DDX Digital Transformation',
  },
  {
    id: 3,
    category: 'saha',
    layoutClass: 'bento-tall',
    src: '/assets/img/34dd99_84626ddfdb5440c49207878ebf6bf265_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - TEKNOFEST Technology Competitions',
    ariaLabel: 'Enlarge photo: TEKNOFEST Technology Competitions',
  },
  {
    id: 4,
    category: 'odul',
    layoutClass: 'bento-tall',
    src: '/assets/img/TBDBİB25.webp',
    alt: "Prof. Dr. Cihan Çetinkaya - TBD Public-BIB'25 Summit and Informatics Service Awards",
    ariaLabel: "Enlarge photo: TBD Public-BIB'25 Summit and Informatics Awards",
  },
  {
    id: 5,
    category: 'konferans',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_e949062825d0497198997aec978611d4_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Digital Transformation and Industry 4.0 Seminar',
    ariaLabel: 'Enlarge photo: Digital Transformation Seminar',
  },
  {
    id: 6,
    category: 'odul',
    layoutClass: 'bento-standard',
    src: '/assets/img/34dd99_3855a332ad9c4c71a19afe013a8b4504_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - BIB26 Informatics Innovation Summit',
    ariaLabel: 'Enlarge photo: BIB26 Informatics Innovation Summit',
  },
  {
    id: 7,
    category: 'odul',
    layoutClass: 'bento-standard',
    src: '/assets/img/34dd99_721e5a4ac9544533a4f0b80e0c283f9b_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Bursa Technical University Conference',
    ariaLabel: 'Enlarge photo: Bursa Technical University Panel',
  },
  {
    id: 8,
    category: 'saha',
    layoutClass: 'bento-standard',
    src: '/assets/img/34dd99_688ce71fd5874c50b2720f570a16d220_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Executive Training & Digital Capabilities',
    ariaLabel: 'Enlarge photo: Executive Training',
  },
  {
    id: 9,
    category: 'konferans',
    layoutClass: 'bento-standard',
    src: '/assets/img/34dd99_e25641b583e1468b9f34613182d17b5c_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - CreativeU Entrepreneurship & Innovation Workshop',
    ariaLabel: 'Enlarge photo: CreativeU Innovation Workshop',
  },
  {
    id: 10,
    category: 'konferans',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_e81f19df5a8441dda4e30224e70f783d~mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - BTU Academic Session',
    ariaLabel: 'Enlarge photo: BTU Engineering Session',
  },
  {
    id: 11,
    category: 'saha',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_d9c310bdae3f4789b4db3f70f2c2cb11_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Adana Regional Innovation Summit',
    ariaLabel: 'Enlarge photo: Adana Innovation and Industry Summit',
  },
  {
    id: 12,
    category: 'konferans',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_5accd58fe749494b87c91388c8d953a7_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Adana Alparslan Türkeş ATU Campus',
    ariaLabel: 'Enlarge photo: Adana Alparslan Türkeş ATU Campus',
  },
  {
    id: 13,
    category: 'saha',
    layoutClass: 'bento-tall',
    src: '/assets/img/TCSTBCKA.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Ministry of Industry and Technology & ÇKA Project',
    ariaLabel: 'Enlarge photo: Ministry of Industry and Technology & ÇKA Project',
  },
  {
    id: 14,
    category: 'konferans',
    layoutClass: 'bento-wide',
    src: '/assets/img/34dd99_6f8369befed8417189e0e4f68a216a28_mv2.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Stockholm International Conference',
    ariaLabel: 'Enlarge photo: Stockholm International Conference',
  },
  {
    id: 15,
    category: 'konferans',
    layoutClass: 'bento-tall',
    src: '/assets/img/TBD38.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - Turkish Informatics Association 38th National Informatics Convention (TBD 38)',
    ariaLabel: 'Enlarge photo: TBD 38th National Informatics Convention',
  },
  {
    id: 16,
    category: 'konferans',
    layoutClass: 'bento-wide',
    src: '/assets/img/TCUAB12.webp',
    alt: 'Prof. Dr. Cihan Çetinkaya - 12th Transport and Communications Council',
    ariaLabel: 'Enlarge photo: 12th Transport and Communications Council',
  },
];

export default function EnglishGalleryPage() {
  const [filter, setFilter] = useState<'all' | 'konferans' | 'saha' | 'odul'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Visual Archive &amp; Activities</span>
          <h1 className="section-title">Gallery</h1>
          <p className="section-desc">
            Photo archive documenting scientific keynote addresses, international congresses, industrial project
            deployments, and university events of Prof. Dr. Cihan Çetinkaya.
          </p>
        </div>

        {/* ================= Interactive Category Filters ================= */}
        <div className="gallery-filter-bar" role="tablist" aria-label="Gallery Filters">
          <button
            type="button"
            className={`gallery-filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            role="tab"
            aria-selected={filter === 'all'}
          >
            <span>All Photos</span>
            <span className="filter-count">16</span>
          </button>
          <button
            type="button"
            className={`gallery-filter-btn ${filter === 'konferans' ? 'active' : ''}`}
            onClick={() => setFilter('konferans')}
            role="tab"
            aria-selected={filter === 'konferans'}
          >
            <span>Conferences &amp; Congresses</span>
            <span className="filter-count">7</span>
          </button>
          <button
            type="button"
            className={`gallery-filter-btn ${filter === 'saha' ? 'active' : ''}`}
            onClick={() => setFilter('saha')}
            role="tab"
            aria-selected={filter === 'saha'}
          >
            <span>Industry &amp; Field Work</span>
            <span className="filter-count">5</span>
          </button>
          <button
            type="button"
            className={`gallery-filter-btn ${filter === 'odul' ? 'active' : ''}`}
            onClick={() => setFilter('odul')}
            role="tab"
            aria-selected={filter === 'odul'}
          >
            <span>Awards &amp; Ceremonies</span>
            <span className="filter-count">4</span>
          </button>
        </div>

        {/* ================= Bento Grid ================= */}
        <div className="bento-gallery-grid" id="photo-gallery" role="region" aria-label="Gallery">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`bento-item ${item.layoutClass}`}
              data-category={item.category}
              tabIndex={0}
              role="button"
              aria-label={item.ariaLabel}
              onClick={() => openLightbox(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(idx);
                }
              }}
            >
              <div className="bento-thumb">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={item.id === 16 ? { objectPosition: 'top' } : undefined}
                />
                <div className="bento-overlay">
                  <span className="bento-zoom-pill" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    Enlarge Photo
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= Fullscreen Lightbox Modal ================= */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          id="gallery-lightbox"
          className="gallery-lightbox active"
          role="dialog"
          aria-modal="true"
          style={{ display: 'flex' }}
          onClick={closeLightbox}
        >
          <div className="lightbox-backdrop"></div>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close"
              onClick={closeLightbox}
            >
              &times;
            </button>
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Previous Photo"
              onClick={prevLightbox}
            >
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <div className="lightbox-image-wrap">
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="lightbox-img"
                id="lightbox-img"
              />
            </div>
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Next Photo"
              onClick={nextLightbox}
            >
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
            <div className="lightbox-counter" id="lightbox-counter">
              {lightboxIndex + 1} / {filteredItems.length}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
