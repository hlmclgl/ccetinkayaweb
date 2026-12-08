'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import coursesData from '@/data/courses.json';

interface CourseMaterial {
  id: string;
  title: string;
  type?: string;
  fileUrl?: string;
  isLocked?: boolean;
}

interface CourseItem {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  level: string; // 'lisans' | 'yuksek-lisans' | 'doktora'
  language: string;
  hours: string;
  university?: string;
  description: string;
  syllabusUrl?: string;
  materials?: CourseMaterial[];
}

export default function CoursesPage() {
  const courses = coursesData as CourseItem[];

  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalCourseTitle, setModalCourseTitle] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPortalPassword, setShowPortalPassword] = useState<boolean>(false);

  const counts = useMemo(() => {
    return {
      all: courses.length,
      lisans: courses.filter((c) => c.level === 'lisans').length,
      yuksekLisans: courses.filter((c) => c.level === 'yuksek-lisans').length,
      doktora: courses.filter((c) => c.level === 'doktora').length,
    };
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return courses.filter((c) => {
      const matchesLevel = filterLevel === 'all' || c.level === filterLevel;
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.language && c.language.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q));
      return matchesLevel && matchesSearch;
    });
  }, [courses, filterLevel, searchQuery]);

  const handleOpenLocked = (courseTitle: string) => {
    setModalCourseTitle(courseTitle);
    setShowModal(true);
  };

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      'Sayın öğrencimiz,\n\nÖğrenci portalı arayüzü görsel olarak hazırlanmıştır. ALMS & Öğrenci İşleri (OBS) veri tabanı entegrasyonu tamamlandığında kurumsal hesabınızla tüm ders slaytlarına doğrudan erişebileceksiniz.'
    );
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      'Sayın öğrencimiz,\n\nÖğrenci yetkilendirme modülü görsel önizleme aşamasındadır. Yakında aktif hale getirilecektir.'
    );
    setShowModal(false);
  };

  return (
    <main className="section">
      <div className="container">
        {/* Sayfa Başlığı */}
        <div className="section-header">
          <span className="section-label">Ders Materyalleri ve Eğitim Kaynakları</span>
          <h1 className="section-title">Verilen Dersler ve Ders Materyalleri</h1>
          <p className="section-desc">
            Prof. Dr. Cihan Çetinkaya tarafından Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi bünyesinde
            yürütülen lisans, yüksek lisans ve doktora dersleri, ders izlenceleri ve dijital öğrenci kaynakları.
          </p>
        </div>

        {/* ================= ÖĞRENCİ GİRİŞ PORTALI ================= */}
        <section className="student-portal-banner" id="student-portal">
          <div className="student-portal-info">
            <h3>
              <i className="fas fa-user-graduate" style={{ marginRight: '8px' }}></i>
              Öğrenci Bilgi &amp; Ders Materyalleri Portalı
            </h3>
            <p>
              Ders sunumları, haftalık vaka çalışmaları, laboratuvar veri setleri ve sınav hazırlık dokümanları telif ve
              akademik gizlilik gereği yalnızca derse kayıtlı öğrencilere açıktır. Materyalleri incelemek ve indirmek için
              lütfen kurumsal öğrenci hesabınızla giriş yapınız.
            </p>
            <div className="student-portal-badges">
              <span className="student-portal-badge">
                <i className="fas fa-lock" style={{ color: 'var(--accent-burgundy)', marginRight: '6px' }}></i>
                Korumalı Ders İçerikleri
              </span>
              <span className="student-portal-badge">
                <i className="fas fa-shield-alt" style={{ color: '#10b981', marginRight: '6px' }}></i>
                256-Bit Güvenlik
              </span>
            </div>
          </div>

          {/* Görsel Giriş Formu */}
          <div className="student-login-box">
            <div className="student-login-box-header">
              <h4>
                <i className="fas fa-id-card" style={{ marginRight: '6px' }}></i> Öğrenci Girişi
              </h4>
              <span className="status-indicator">
                <span className="status-dot"></span> Portala Bağlı
              </span>
            </div>
            <form id="student-portal-form" onSubmit={handlePortalSubmit}>
              <div className="form-group-custom">
                <label htmlFor="portal-student-id">Öğrenci No / Kurumsal E-Posta</label>
                <input
                  type="text"
                  id="portal-student-id"
                  className="form-input-custom"
                  placeholder="ornek: 2200100@atu.edu.tr"
                  required
                />
              </div>
              <div className="form-group-custom">
                <label htmlFor="portal-password">
                  <span>Şifre</span>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Şifre sıfırlama işlemleri ATÜ Öğrenci İşleri Bilgi Sistemi (OBS) üzerinden yürütülmektedir.');
                    }}
                    style={{ color: 'var(--oxford-blue)', textDecoration: 'underline', fontSize: '0.76rem' }}
                  >
                    Şifremi Unuttum
                  </a>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPortalPassword ? 'text' : 'password'}
                    id="portal-password"
                    className="form-input-custom"
                    placeholder="••••••••"
                    required
                    style={{ paddingRight: '36px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPortalPassword(!showPortalPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                    }}
                    title="Şifreyi Göster/Gizle"
                  >
                    <i className={showPortalPassword ? 'far fa-eye-slash' : 'far fa-eye'}></i>
                  </button>
                </div>
              </div>
              <div className="form-actions-row">
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input type="checkbox" id="portal-remember" defaultChecked /> Beni Hatırla
                </label>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ATÜ E-Posta</span>
              </div>
              <button type="submit" className="btn-student-login">
                <i className="fas fa-sign-in-alt" style={{ marginRight: '6px' }}></i> Öğrenci Girişi Yap &rarr;
              </button>
              <div className="login-notice-text">
                <i className="fas fa-info-circle" style={{ marginRight: '4px' }}></i> Bu alan arayüz önizlemesidir. ALMS /
                OBS kimlik doğrulama entegrasyonu çok yakında bağlanacaktır.
              </div>
            </form>
          </div>
        </section>

        {/* ================= DERSLER BÖLÜMÜ ================= */}
        <section style={{ marginTop: '50px' }}>
          <div className="courses-toolbar">
            {/* Düzey Filtreleri */}
            <div className="course-filter-group" id="course-filter-group">
              <button
                className={`course-filter-btn ${filterLevel === 'all' ? 'active' : ''}`}
                onClick={() => setFilterLevel('all')}
              >
                Tüm Dersler ({counts.all})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'lisans' ? 'active' : ''}`}
                onClick={() => setFilterLevel('lisans')}
              >
                Lisans ({counts.lisans})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'yuksek-lisans' ? 'active' : ''}`}
                onClick={() => setFilterLevel('yuksek-lisans')}
              >
                Yüksek Lisans ({counts.yuksekLisans})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'doktora' ? 'active' : ''}`}
                onClick={() => setFilterLevel('doktora')}
              >
                Doktora ({counts.doktora})
              </button>
            </div>

            {/* Görünüm Değiştirici (Kart / Tablo) & Arama */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  id="course-search-input"
                  className="form-input-custom"
                  placeholder="Ders adı veya dil ara..."
                  style={{ paddingLeft: '32px', width: '220px', height: '38px' }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i
                  className="fas fa-search"
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                  }}
                ></i>
              </div>
              <div className="view-mode-toggle" id="view-mode-toggle">
                <button
                  className={`view-mode-btn ${viewMode === 'cards' ? 'active' : ''}`}
                  id="btn-view-cards"
                  title="Kart Görünümü"
                  onClick={() => setViewMode('cards')}
                >
                  <i className="fas fa-th-large" style={{ marginRight: '6px' }}></i> Kartlar
                </button>
                <button
                  className={`view-mode-btn ${viewMode === 'table' ? 'active' : ''}`}
                  id="btn-view-table"
                  title="Öğrenim Düzeyi Tablo Görünümü"
                  onClick={() => setViewMode('table')}
                >
                  <i className="fas fa-table" style={{ marginRight: '6px' }}></i> Tablo
                </button>
              </div>
            </div>
          </div>

          {/* 1. GÖRÜNÜM: KARTLAR GRID */}
          {viewMode === 'cards' && (
            <div className="courses-grid" id="courses-grid-view">
              {filteredCourses.map((c) => {
                const levelClass =
                  c.level === 'lisans'
                    ? 'lisans'
                    : c.level === 'yuksek-lisans'
                    ? 'yuksek-lisans'
                    : 'doktora';
                const levelLabel =
                  c.level === 'lisans'
                    ? 'Lisans'
                    : c.level === 'yuksek-lisans'
                    ? 'Yüksek Lisans'
                    : 'Doktora';

                return (
                  <article key={c.id} className="course-card-enhanced" data-level={c.level}>
                    <div className="course-card-top">
                      <span className={`level-badge ${levelClass}`}>
                        <i className="fas fa-graduation-cap" style={{ marginRight: '4px' }}></i>
                        {levelLabel}
                      </span>
                      <span className="course-pill">
                        <i className="fas fa-globe" style={{ marginRight: '4px' }}></i>
                        {c.language || 'İngilizce'}
                      </span>
                    </div>

                    <h2 className="course-title-enhanced">{c.title}</h2>

                    <div className="course-meta-pills">
                      <span className="course-pill">
                        <i className="far fa-clock" style={{ marginRight: '4px' }}></i>
                        {c.hours || '3 Saat / Hafta'}
                      </span>
                      <span className="course-pill">
                        <i className="fas fa-university" style={{ marginRight: '4px' }}></i>
                        {c.university || 'ATÜ'}
                      </span>
                    </div>

                    <p className="course-desc-enhanced">{c.description}</p>

                    <div className="course-material-box">
                      <div className="course-material-header">
                        <span>
                          <i className="fas fa-folder-open" style={{ marginRight: '4px' }}></i> Ders Dosyaları
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--accent-burgundy)' }}>
                          <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Korumalı
                        </span>
                      </div>

                      <div className="course-material-buttons">
                        <a
                          href={c.syllabusUrl || '#syllabus'}
                          className="mat-btn mat-btn-public"
                          title="Genel İzlence Bilgisi"
                        >
                          <i className="far fa-file-alt" style={{ marginRight: '4px' }}></i> İzlence (Açık)
                        </a>

                        {c.materials && c.materials.length > 0 ? (
                          c.materials.map((mat) => (
                            <button
                              key={mat.id}
                              type="button"
                              className={`mat-btn ${mat.isLocked ? 'mat-btn-locked' : 'mat-btn-public'}`}
                              onClick={() => {
                                if (mat.isLocked) {
                                  handleOpenLocked(c.title);
                                } else if (mat.fileUrl) {
                                  window.open(mat.fileUrl, '_blank');
                                }
                              }}
                              title={mat.title}
                            >
                              <i
                                className={mat.isLocked ? 'fas fa-lock' : 'fas fa-download'}
                                style={{ marginRight: '4px' }}
                              ></i>
                              {mat.title.length > 22 ? mat.title.substring(0, 22) + '...' : mat.title}
                            </button>
                          ))
                        ) : (
                          <>
                            <button
                              type="button"
                              className="mat-btn mat-btn-locked"
                              onClick={() => handleOpenLocked(c.title)}
                              title="Haftalık Ders Slaytları (Öğrenci Girişi Gerekir)"
                            >
                              <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Slaytlar (Kilitli)
                            </button>
                            <button
                              type="button"
                              className="mat-btn mat-btn-locked"
                              onClick={() => handleOpenLocked(c.title)}
                              title="Vaka Çalışmaları & Veri Setleri (Öğrenci Girişi Gerekir)"
                            >
                              <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Vaka &amp; Veri Seti
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* 2. GÖRÜNÜM: TABLO GÖRÜNÜMÜ */}
          {viewMode === 'table' && (
            <div className="course-table-container" id="courses-table-view">
              <table className="course-table">
                <thead>
                  <tr>
                    <th style={{ width: '170px' }}>Öğrenim Düzeyi</th>
                    <th>Ders Adı</th>
                    <th style={{ width: '140px' }}>Dili</th>
                    <th style={{ width: '130px' }}>Haftalık Saati</th>
                    <th style={{ width: '160px' }}>Materyal Erişimi</th>
                  </tr>
                </thead>
                <tbody id="course-table-body">
                  {filteredCourses.map((c) => {
                    const levelClass =
                      c.level === 'lisans'
                        ? 'lisans'
                        : c.level === 'yuksek-lisans'
                        ? 'yuksek-lisans'
                        : 'doktora';
                    const levelLabel =
                      c.level === 'lisans'
                        ? 'Lisans'
                        : c.level === 'yuksek-lisans'
                        ? 'Yüksek Lisans'
                        : 'Doktora';

                    return (
                      <tr key={c.id} data-level={c.level}>
                        <td>
                          <span className={`level-badge ${levelClass}`}>
                            <i className="fas fa-graduation-cap" style={{ marginRight: '4px' }}></i>
                            {levelLabel}
                          </span>
                        </td>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                            {c.title}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {c.description}
                          </div>
                        </td>
                        <td>
                          <span className="course-pill">
                            <i className="fas fa-globe" style={{ marginRight: '4px' }}></i> {c.language || 'İngilizce'}
                          </span>
                        </td>
                        <td>
                          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                            {c.hours || '3 Saat / Hafta'}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="mat-btn mat-btn-locked"
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() => handleOpenLocked(c.title)}
                          >
                            <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Materyal Portalı
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {filteredCourses.length === 0 && (
            <div
              id="no-courses-found"
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'var(--text-muted)',
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-line)',
                marginTop: '20px',
              }}
            >
              <i className="fas fa-search" style={{ fontSize: '2.5rem', marginBottom: '14px', opacity: 0.4 }}></i>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Aradığınız Kriterlere Uygun Ders Bulunamadı</h3>
              <p style={{ fontSize: '0.9rem', margin: 0 }}>
                Lütfen arama terimini veya öğrenim düzeyi filtrelerini değiştirerek tekrar deneyiniz.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* ================= ÖĞRENCİ GİRİŞİ MODAL ================= */}
      {showModal && (
        <div className="student-modal-overlay active" id="student-login-modal" aria-hidden="false">
          <div className="student-modal-card">
            <button
              type="button"
              className="modal-close-trigger"
              id="modal-close-btn"
              aria-label="Kapat"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-line)',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                  color: 'var(--oxford-blue)',
                  marginBottom: '12px',
                }}
              >
                <i className="fas fa-lock"></i>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Ders Materyali Erişimi</h3>
              <p id="modal-course-title" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                {modalCourseTitle ? `"${modalCourseTitle}" dersi korumalı materyalleri için giriş yapınız.` : 'Korumalı materyallere erişmek için öğrenci girişi yapınız.'}
              </p>
            </div>

            <form onSubmit={handleModalSubmit}>
              <div className="form-group-custom">
                <label htmlFor="modal-student-id">Öğrenci No / Kurumsal E-posta</label>
                <input
                  type="text"
                  id="modal-student-id"
                  className="form-input-custom"
                  placeholder="2200100@atu.edu.tr"
                  required
                />
              </div>

              <div className="form-group-custom">
                <label htmlFor="modal-password">
                  <span>Şifre</span>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Şifre sıfırlama OBS sistemi üzerinden yapılmaktadır.');
                    }}
                    style={{ color: 'var(--oxford-blue)', textDecoration: 'underline', fontSize: '0.76rem' }}
                  >
                    Şifremi Unuttum
                  </a>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="modal-password"
                    className="form-input-custom"
                    placeholder="••••••••"
                    required
                    style={{ paddingRight: '36px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                    }}
                  >
                    <i className={showPassword ? 'far fa-eye-slash' : 'far fa-eye'}></i>
                  </button>
                </div>
              </div>

              <div className="form-actions-row">
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked /> Beni Hatırla
                </label>
              </div>

              <button type="submit" className="btn-student-login">
                <i className="fas fa-key" style={{ marginRight: '6px' }}></i> Doğrula ve Materyali Aç &rarr;
              </button>

              <div className="login-notice-text">
                <i className="fas fa-info-circle" style={{ marginRight: '4px' }}></i> Görsel önizleme aşamasındadır; ALMS
                öğrenci entegrasyonu tamamlandığında tek tıkla indirilebilecektir.
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
