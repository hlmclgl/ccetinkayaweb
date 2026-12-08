'use client';

import React, { useState, useMemo } from 'react';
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
  hoursEn?: string;
  university?: string;
  description: string;
  descriptionEn?: string;
  syllabusUrl?: string;
  materials?: CourseMaterial[];
}

export default function EnglishCoursesPage() {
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
      const title = c.titleEn || c.title;
      const desc = c.descriptionEn || c.description;
      const matchesLevel = filterLevel === 'all' || c.level === filterLevel;
      const matchesSearch =
        !q ||
        title.toLowerCase().includes(q) ||
        (c.language && c.language.toLowerCase().includes(q)) ||
        (desc && desc.toLowerCase().includes(q));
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
      'Dear Student,\n\nThe student portal interface is currently in preview mode. Once the university ALMS / SIS database integration is finalized, you will be able to download all course slide decks and assignments using your university credentials.'
    );
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      'Dear Student,\n\nThe student authorization module is currently in preview mode. It will be enabled soon.'
    );
    setShowModal(false);
  };

  return (
    <main className="section">
      <div className="container">
        {/* Page Header */}
        <div className="section-header">
          <span className="section-label">Academic Curriculum &amp; Student Resources</span>
          <h1 className="section-title">Courses Taught &amp; Educational Materials</h1>
          <p className="section-desc">
            Undergraduate, Master&apos;s, and Ph.D. level courses, official syllabi, and digital course resources
            coordinated by Prof. Dr. Cihan Çetinkaya at Adana Alparslan Türkeş Science and Technology University.
          </p>
        </div>

        {/* ================= STUDENT PORTAL BANNER ================= */}
        <section className="student-portal-banner" id="student-portal">
          <div className="student-portal-info">
            <h3>
              <i className="fas fa-user-graduate" style={{ marginRight: '8px' }}></i>
              Student Information &amp; Course Materials Portal
            </h3>
            <p>
              Lecture slide decks, weekly case studies, lab datasets, and exam preparation documents are restricted to
              enrolled students under academic copyright. To access and download course resources, please sign in with
              your university student credentials.
            </p>
            <div className="student-portal-badges">
              <span className="student-portal-badge">
                <i className="fas fa-lock" style={{ color: 'var(--accent-burgundy)', marginRight: '6px' }}></i>
                Protected Course Materials
              </span>
              <span className="student-portal-badge">
                <i className="fas fa-shield-alt" style={{ color: '#10b981', marginRight: '6px' }}></i>
                256-Bit Encryption
              </span>
            </div>
          </div>

          {/* Student Login Box */}
          <div className="student-login-box">
            <div className="student-login-box-header">
              <h4>
                <i className="fas fa-id-card" style={{ marginRight: '6px' }}></i> Student Sign In
              </h4>
              <span className="status-indicator">
                <span className="status-dot"></span> Portal Online
              </span>
            </div>
            <form id="student-portal-form" onSubmit={handlePortalSubmit}>
              <div className="form-group-custom">
                <label htmlFor="portal-student-id">Student ID / University Email</label>
                <input
                  type="text"
                  id="portal-student-id"
                  className="form-input-custom"
                  placeholder="e.g. 2200100@atu.edu.tr"
                  required
                />
              </div>
              <div className="form-group-custom">
                <label htmlFor="portal-password">
                  <span>Password</span>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Password resets are managed directly through the university Student Information System (OBS).');
                    }}
                    style={{ color: 'var(--oxford-blue)', textDecoration: 'underline', fontSize: '0.76rem' }}
                  >
                    Forgot Password?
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
                    title="Toggle Password Visibility"
                  >
                    <i className={showPortalPassword ? 'far fa-eye-slash' : 'far fa-eye'}></i>
                  </button>
                </div>
              </div>
              <div className="form-actions-row">
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input type="checkbox" id="portal-remember" defaultChecked /> Remember Me
                </label>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>ATU Webmail</span>
              </div>
              <button type="submit" className="btn-student-login">
                <i className="fas fa-sign-in-alt" style={{ marginRight: '6px' }}></i> Sign In &amp; Access Resources &rarr;
              </button>
              <div className="login-notice-text">
                <i className="fas fa-info-circle" style={{ marginRight: '4px' }}></i> Preview interface. ALMS / SIS
                identity federation will be activated shortly.
              </div>
            </form>
          </div>
        </section>

        {/* ================= COURSES SECTION ================= */}
        <section style={{ marginTop: '50px' }}>
          <div className="courses-toolbar">
            {/* Level Filters */}
            <div className="course-filter-group" id="course-filter-group">
              <button
                className={`course-filter-btn ${filterLevel === 'all' ? 'active' : ''}`}
                onClick={() => setFilterLevel('all')}
              >
                All Courses ({counts.all})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'lisans' ? 'active' : ''}`}
                onClick={() => setFilterLevel('lisans')}
              >
                Undergraduate ({counts.lisans})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'yuksek-lisans' ? 'active' : ''}`}
                onClick={() => setFilterLevel('yuksek-lisans')}
              >
                Master&apos;s (M.Sc.) ({counts.yuksekLisans})
              </button>
              <button
                className={`course-filter-btn ${filterLevel === 'doktora' ? 'active' : ''}`}
                onClick={() => setFilterLevel('doktora')}
              >
                Doctoral (Ph.D.) ({counts.doktora})
              </button>
            </div>

            {/* View Mode Toggle & Search */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  id="course-search-input"
                  className="form-input-custom"
                  placeholder="Search course title or language..."
                  style={{ paddingLeft: '32px', width: '240px', height: '38px' }}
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
                  title="Card View"
                  onClick={() => setViewMode('cards')}
                >
                  <i className="fas fa-th-large" style={{ marginRight: '6px' }}></i> Cards
                </button>
                <button
                  className={`view-mode-btn ${viewMode === 'table' ? 'active' : ''}`}
                  id="btn-view-table"
                  title="Table View"
                  onClick={() => setViewMode('table')}
                >
                  <i className="fas fa-table" style={{ marginRight: '6px' }}></i> Table
                </button>
              </div>
            </div>
          </div>

          {/* 1. CARDS GRID VIEW */}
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
                    ? 'Undergraduate'
                    : c.level === 'yuksek-lisans'
                    ? "Master's (M.Sc.)"
                    : 'Doctoral (Ph.D.)';

                return (
                  <article key={c.id} className="course-card-enhanced" data-level={c.level}>
                    <div className="course-card-top">
                      <span className={`level-badge ${levelClass}`}>
                        <i className="fas fa-graduation-cap" style={{ marginRight: '4px' }}></i>
                        {levelLabel}
                      </span>
                      <span className="course-pill">
                        <i className="fas fa-globe" style={{ marginRight: '4px' }}></i>
                        {c.language || 'English'}
                      </span>
                    </div>

                    <h2 className="course-title-enhanced">{c.titleEn || c.title}</h2>

                    <div className="course-meta-pills">
                      <span className="course-pill">
                        <i className="far fa-clock" style={{ marginRight: '4px' }}></i>
                        {c.hoursEn || c.hours || '3 Hours / Week'}
                      </span>
                      <span className="course-pill">
                        <i className="fas fa-university" style={{ marginRight: '4px' }}></i>
                        {c.university || 'ATU'}
                      </span>
                    </div>

                    <p className="course-desc-enhanced">{c.descriptionEn || c.description}</p>

                    <div className="course-material-box">
                      <div className="course-material-header">
                        <span>
                          <i className="fas fa-folder-open" style={{ marginRight: '4px' }}></i> Course Files
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--accent-burgundy)' }}>
                          <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Protected
                        </span>
                      </div>

                      <div className="course-material-buttons">
                        <a
                          href={c.syllabusUrl || '#syllabus'}
                          className="mat-btn mat-btn-public"
                          title="Official Course Syllabus"
                        >
                          <i className="far fa-file-alt" style={{ marginRight: '4px' }}></i> Syllabus (Public)
                        </a>

                        {c.materials && c.materials.length > 0 ? (
                          c.materials.map((mat) => (
                            <button
                              key={mat.id}
                              type="button"
                              className={`mat-btn ${mat.isLocked ? 'mat-btn-locked' : 'mat-btn-public'}`}
                              onClick={() => {
                                if (mat.isLocked) {
                                  handleOpenLocked(c.titleEn || c.title);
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
                              onClick={() => handleOpenLocked(c.titleEn || c.title)}
                              title="Weekly Lecture Slides (Student Login Required)"
                            >
                              <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Slides (Locked)
                            </button>
                            <button
                              type="button"
                              className="mat-btn mat-btn-locked"
                              onClick={() => handleOpenLocked(c.titleEn || c.title)}
                              title="Case Studies & Datasets (Student Login Required)"
                            >
                              <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Case &amp; Data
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

          {/* 2. TABLE VIEW */}
          {viewMode === 'table' && (
            <div className="course-table-container" id="courses-table-view">
              <table className="course-table">
                <thead>
                  <tr>
                    <th style={{ width: '170px' }}>Level</th>
                    <th>Course Title</th>
                    <th style={{ width: '140px' }}>Language</th>
                    <th style={{ width: '130px' }}>Hours / Week</th>
                    <th style={{ width: '160px' }}>Material Access</th>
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
                        ? 'Undergraduate'
                        : c.level === 'yuksek-lisans'
                        ? "Master's (M.Sc.)"
                        : 'Doctoral (Ph.D.)';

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
                            {c.titleEn || c.title}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {c.descriptionEn || c.description}
                          </div>
                        </td>
                        <td>
                          <span className="course-pill">
                            <i className="fas fa-globe" style={{ marginRight: '4px' }}></i> {c.language || 'English'}
                          </span>
                        </td>
                        <td>
                          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                            {c.hoursEn || c.hours || '3 Hours / Week'}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="mat-btn mat-btn-locked"
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() => handleOpenLocked(c.titleEn || c.title)}
                          >
                            <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Portal Access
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
              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>No Courses Found Matching Your Criteria</h3>
              <p style={{ fontSize: '0.9rem', margin: 0 }}>
                Please adjust your search terms or degree level filters and try again.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* ================= STUDENT LOGIN MODAL ================= */}
      {showModal && (
        <div className="student-modal-overlay active" id="student-login-modal" aria-hidden="false">
          <div className="student-modal-card">
            <button
              type="button"
              className="modal-close-trigger"
              id="modal-close-btn"
              aria-label="Close"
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
              <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Course Resource Access</h3>
              <p id="modal-course-title" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                {modalCourseTitle ? `Please sign in to access protected files for "${modalCourseTitle}".` : 'Please sign in to access restricted materials.'}
              </p>
            </div>

            <form onSubmit={handleModalSubmit}>
              <div className="form-group-custom">
                <label htmlFor="modal-student-id">Student ID / University Email</label>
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
                  <span>Password</span>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Password resets are managed via the university SIS (OBS).');
                    }}
                    style={{ color: 'var(--oxford-blue)', textDecoration: 'underline', fontSize: '0.76rem' }}
                  >
                    Forgot Password?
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
                  <input type="checkbox" defaultChecked /> Remember Me
                </label>
              </div>

              <button type="submit" className="btn-student-login">
                <i className="fas fa-key" style={{ marginRight: '6px' }}></i> Verify &amp; Unlock Material &rarr;
              </button>

              <div className="login-notice-text">
                <i className="fas fa-info-circle" style={{ marginRight: '4px' }}></i> Preview interface. ALMS student
                integration will provide direct single sign-on downloads.
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
