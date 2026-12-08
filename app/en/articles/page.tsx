'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import articlesData from '@/data/articles.json';

interface Article {
  id: string;
  slug: string;
  slugEn?: string;
  title: string;
  titleEn?: string;
  category: string;
  categoryEn?: string;
  categorySlug: string;
  date: string;
  dateEn?: string;
  readTime: string;
  readTimeEn?: string;
  image: string;
  excerpt: string;
  excerptEn?: string;
  contentHtml: string;
  contentHtmlEn?: string;
  tags?: string[];
  tagsEn?: string[];
}

export default function EnglishArticlesPage() {
  const articles = articlesData as Article[];

  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedArticle = useMemo(() => {
    if (!selectedArticleId) return null;
    return articles.find((a) => a.id === selectedArticleId || a.slug === selectedArticleId || a.slugEn === selectedArticleId) || null;
  }, [articles, selectedArticleId]);

  const currentIndex = useMemo(() => {
    if (!selectedArticle) return -1;
    return articles.findIndex((a) => a.id === selectedArticle.id);
  }, [articles, selectedArticle]);

  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  const filteredArticles = useMemo(() => {
    if (filterCategory === 'all') return articles;
    return articles.filter((a) => a.categorySlug === filterCategory);
  }, [articles, filterCategory]);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      const urlParams = new URLSearchParams(window.location.search);
      const target = hash || urlParams.get('article') || urlParams.get('id');
      if (target) {
        const found = articles.find(
          (a) =>
            a.id === target ||
            a.slug === target ||
            a.slugEn === target ||
            a.id.replace('art_', '') === target
        );
        if (found) {
          setSelectedArticleId(found.id);
        }
      }
    };
    handleHash();
    window.addEventListener('popstate', handleHash);
    return () => window.removeEventListener('popstate', handleHash);
  }, [articles]);

  const openArticle = (id: string) => {
    setSelectedArticleId(id);
    if (typeof window !== 'undefined') {
      history.pushState(null, '', `#${id.replace('art_', '')}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setSelectedArticleId(null);
    if (typeof window !== 'undefined') {
      history.pushState(null, '', window.location.pathname);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="section">
      <div className="container">
        {/* Page Header */}
        <div className="section-header" id="page-section-header">
          <span className="section-label">Perspectives &amp; Editorial Notes</span>
          <h1 className="section-title">Articles &amp; Thought Pieces</h1>
          <p className="section-desc">
            Analytical insights, editorial perspectives, and strategic essays covering educational technologies, learning
            analytics, Industry 4.0, decision support architectures, and university-industry integration.
          </p>
        </div>

        {/* 2-Column Blog Layout */}
        <div className="blog-page-layout">
          {/* Main Column */}
          <div className="blog-main-col" id="blog-main">
            {/* ================= VIEW 1: ARTICLES LIST ================= */}
            {!selectedArticle ? (
              <section id="blog-list-view" aria-label="Blog Articles List">
                {/* Category Filters */}
                <div className="blog-filter-bar" role="tablist" aria-label="Filter by Category">
                  <button
                    className={`blog-filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('all')}
                    role="tab"
                    aria-selected={filterCategory === 'all'}
                  >
                    <i className="fas fa-layer-group" style={{ marginRight: '6px' }}></i> All Articles ({articles.length})
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'dijital-egitim' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('dijital-egitim')}
                    role="tab"
                    aria-selected={filterCategory === 'dijital-egitim'}
                  >
                    <i className="fas fa-graduation-cap" style={{ marginRight: '6px' }}></i> Digital Education
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'ogrenme-analitigi' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('ogrenme-analitigi')}
                    role="tab"
                    aria-selected={filterCategory === 'ogrenme-analitigi'}
                  >
                    <i className="fas fa-chart-line" style={{ marginRight: '6px' }}></i> Learning Analytics
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'akademik-iletisim' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('akademik-iletisim')}
                    role="tab"
                    aria-selected={filterCategory === 'akademik-iletisim'}
                  >
                    <i className="fas fa-bullhorn" style={{ marginRight: '6px' }}></i> Academic Outreach
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'endustri-inovasyon' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('endustri-inovasyon')}
                    role="tab"
                    aria-selected={filterCategory === 'endustri-inovasyon'}
                  >
                    <i className="fas fa-cogs" style={{ marginRight: '6px' }}></i> Industry &amp; Innovation
                  </button>
                </div>

                {/* Cards Grid */}
                <div className="blog-cards-grid" id="blog-cards-container">
                  {filteredArticles.map((article) => (
                    <article
                      key={article.id}
                      className="blog-post-card"
                      data-id={article.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Read article: ${article.titleEn || article.title}`}
                      onClick={() => openArticle(article.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openArticle(article.id);
                        }
                      }}
                    >
                      <div className="blog-post-card-media">
                        <img src={article.image} alt={article.titleEn || article.title} loading="lazy" />
                      </div>
                      <div className="blog-post-card-body">
                        <div className="blog-meta-top">
                          <span className="blog-category-badge">{article.categoryEn || article.category}</span>
                          <span>
                            <i className="far fa-clock" style={{ marginRight: '4px' }}></i>
                            {article.readTimeEn || article.readTime}
                          </span>
                        </div>
                        <h2 className="blog-card-title">{article.titleEn || article.title}</h2>
                        <p className="blog-card-excerpt">{article.excerptEn || article.excerpt}</p>
                        <div className="blog-card-footer">
                          <span>
                            <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i>
                            {article.dateEn || article.date}
                          </span>
                          <span className="blog-read-btn">
                            Read Essay <i className="fas fa-arrow-right" style={{ marginLeft: '4px' }}></i>
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}

                  {filteredArticles.length === 0 && (
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: '40px 20px',
                        textAlign: 'center',
                        color: 'var(--text-muted)',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-line)',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      <i className="fas fa-folder-open" style={{ fontSize: '2.2rem', marginBottom: '12px', display: 'block', opacity: 0.5 }}></i>
                      No published articles in this category yet.
                    </div>
                  )}
                </div>

                {/* Editorial Callout */}
                <div
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-line)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '32px',
                    boxShadow: 'var(--shadow-sm)',
                    marginTop: '24px',
                  }}
                >
                  <span className="section-label">Open Access Principle</span>
                  <h3 style={{ fontSize: '1.3rem', margin: '6px 0 12px 0' }}>The Knowledge Bridge Between Academia and Industry</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.75, margin: 0 }}>
                    &ldquo;Universities must not exist as isolated ivory towers of purely theoretical inquiry, but as dynamic
                    knowledge engines fueled by tangible shop-floor industrial problems. Our articles seek to serve as an
                    enduring, lucid bridge between these two spheres.&rdquo;
                  </p>
                </div>
              </section>
            ) : (
              /* ================= VIEW 2: ARTICLE DETAIL (READER VIEW) ================= */
              <article id="blog-detail-view" className="article-detail-container" aria-label="Article Detail">
                {/* Back Button */}
                <button
                  className="article-back-btn"
                  id="btn-back-to-list"
                  title="Return to all articles"
                  onClick={closeArticle}
                >
                  <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i> Back to All Articles
                </button>

                {/* Header & Meta */}
                <header className="article-header">
                  <div className="article-header-meta">
                    <span className="blog-category-badge" id="article-detail-category">
                      {selectedArticle.categoryEn || selectedArticle.category}
                    </span>
                    <div className="article-header-meta-right">
                      <span id="article-detail-readtime">
                        <i className="far fa-clock" style={{ marginRight: '4px' }}></i> {selectedArticle.readTimeEn || selectedArticle.readTime}
                      </span>
                      <span className="meta-dot">&bull;</span>
                      <span id="article-detail-date">
                        <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i> {selectedArticle.dateEn || selectedArticle.date}
                      </span>
                    </div>
                  </div>
                  <h1 className="article-title" id="article-detail-title">
                    {selectedArticle.titleEn || selectedArticle.title}
                  </h1>
                </header>

                {/* Hero Image */}
                <div className="article-hero-img-box">
                  <img src={selectedArticle.image} alt={selectedArticle.titleEn || selectedArticle.title} id="article-detail-img" />
                </div>

                {/* Article Content */}
                <div
                  className="article-body-content"
                  id="article-detail-body"
                  dangerouslySetInnerHTML={{ __html: selectedArticle.contentHtmlEn || selectedArticle.contentHtml }}
                />

                {/* Author Strip */}
                <div className="article-author-strip">
                  <img
                    src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                    alt="Prof. Dr. Cihan Çetinkaya"
                    className="article-author-avatar"
                  />
                  <div>
                    <div className="article-author-name">Prof. Dr. Cihan Çetinkaya</div>
                    <div className="article-author-title">Head of Information Technologies Dept. &bull; ATU</div>
                  </div>
                </div>

                {/* Share Section */}
                <div className="article-share-section" aria-label="Share on Social Media">
                  <div className="article-share-title">
                    <i className="fas fa-share-alt" style={{ color: 'var(--accent-burgundy)', marginRight: '6px' }}></i>
                    <span>Share This Article:</span>
                  </div>
                  <div className="article-share-buttons">
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        typeof window !== 'undefined' ? window.location.href : 'https://www.cihancetinkaya.org'
                      )}`}
                      className="btn-share linkedin"
                      id="share-linkedin"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Share on LinkedIn"
                    >
                      <i className="fab fa-linkedin-in" style={{ marginRight: '6px' }}></i> LinkedIn
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        selectedArticle.titleEn || selectedArticle.title
                      )}&url=${encodeURIComponent(
                        typeof window !== 'undefined' ? window.location.href : 'https://www.cihancetinkaya.org'
                      )}`}
                      className="btn-share twitter"
                      id="share-twitter"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Share on X"
                    >
                      <i className="fab fa-x-twitter" style={{ marginRight: '6px' }}></i> X (Twitter)
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        `${selectedArticle.titleEn || selectedArticle.title} - ${typeof window !== 'undefined' ? window.location.href : ''}`
                      )}`}
                      className="btn-share whatsapp"
                      id="share-whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Share on WhatsApp"
                    >
                      <i className="fab fa-whatsapp" style={{ marginRight: '6px' }}></i> WhatsApp
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        typeof window !== 'undefined' ? window.location.href : 'https://www.cihancetinkaya.org'
                      )}`}
                      className="btn-share facebook"
                      id="share-facebook"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Share on Facebook"
                    >
                      <i className="fab fa-facebook-f" style={{ marginRight: '6px' }}></i> Facebook
                    </a>
                    <button
                      type="button"
                      className="btn-share copy"
                      id="share-copy"
                      title="Copy link to clipboard"
                      onClick={handleCopyLink}
                    >
                      <i className={copied ? 'fas fa-check' : 'fas fa-link'} style={{ marginRight: '6px' }}></i>{' '}
                      <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>

                {/* Article Navigation */}
                <nav className="article-nav-grid" id="article-nav-grid" aria-label="Article Navigation">
                  {prevArticle && (
                    <button
                      type="button"
                      className="article-nav-card"
                      id="prev-article-btn"
                      onClick={() => openArticle(prevArticle.id)}
                      style={{ textAlign: 'left', background: 'none', border: '1px solid var(--border-line)' }}
                    >
                      <span className="article-nav-label">
                        <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i> Previous Article
                      </span>
                      <span className="article-nav-title">{prevArticle.titleEn || prevArticle.title}</span>
                    </button>
                  )}
                  {nextArticle && (
                    <button
                      type="button"
                      className="article-nav-card"
                      id="next-article-btn"
                      onClick={() => openArticle(nextArticle.id)}
                      style={{ textAlign: 'right', marginLeft: 'auto', background: 'none', border: '1px solid var(--border-line)' }}
                    >
                      <span className="article-nav-label" style={{ justifyContent: 'flex-end' }}>
                        Next Article <i className="fas fa-arrow-right" style={{ marginLeft: '6px' }}></i>
                      </span>
                      <span className="article-nav-title">{nextArticle.titleEn || nextArticle.title}</span>
                    </button>
                  )}
                </nav>
              </article>
            )}
          </div>

          {/* Sidebar */}
          <aside className="blog-sidebar" aria-label="Blog Sidebar">
            {/* Widget 1: Recent Articles */}
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">
                <i className="fas fa-newspaper" style={{ color: 'var(--accent-burgundy)', marginRight: '8px' }}></i>{' '}
                Recent Articles
              </h3>
              <div className="sidebar-recent-list" id="sidebar-recent-list">
                {articles.map((item) => (
                  <div
                    key={item.id}
                    className="sidebar-recent-item"
                    role="button"
                    tabIndex={0}
                    onClick={() => openArticle(item.id)}
                    style={{ cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '14px' }}
                  >
                    <img
                      src={item.image}
                      alt={item.titleEn || item.title}
                      style={{ width: '64px', height: '54px', objectFit: 'cover', borderRadius: '4px' }}
                      loading="lazy"
                    />
                    <div>
                      <h4 style={{ fontSize: '0.88rem', margin: '0 0 4px 0', lineHeight: 1.4, color: 'var(--text-main)' }}>
                        {item.titleEn || item.title}
                      </h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i>
                        {item.dateEn || item.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget 2: About Author */}
            <div className="sidebar-widget">
              <div className="sidebar-author-box">
                <img
                  src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                  alt="Prof. Dr. Cihan Çetinkaya"
                  className="sidebar-author-img"
                />
                <h4 className="sidebar-author-name">Prof. Dr. Cihan Çetinkaya</h4>
                <div className="sidebar-author-role">Academician &amp; Strategic Advisory Partner</div>
                <p className="sidebar-author-bio">
                  Head of Information Technologies Dept. at Adana Alparslan Türkeş Science and Technology University.
                  Specializing in operations research, mathematical optimization, decision support systems, and digital maturity models.
                </p>
                <Link href="/en/about" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                  View Full CV &rarr;
                </Link>
              </div>
            </div>

            {/* Widget 3: Topics Cloud */}
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">
                <i className="fas fa-tags" style={{ color: 'var(--accent-burgundy)', marginRight: '8px' }}></i> Topic Cloud
              </h3>
              <div className="sidebar-tags-cloud">
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('dijital-egitim');
                  }}
                >
                  Digital Education
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('ogrenme-analitigi');
                  }}
                >
                  Learning Analytics
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('akademik-iletisim');
                  }}
                >
                  Academic Outreach
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('endustri-inovasyon');
                  }}
                >
                  Industry 4.0
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('endustri-inovasyon');
                  }}
                >
                  Decision Support
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('all');
                  }}
                >
                  Optimization
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('all');
                  }}
                >
                  Industry-Academia
                </button>
              </div>
            </div>

            {/* Widget 4: Corporate Engagement CTA */}
            <div className="sidebar-cta-card">
              <h4>
                <i className="fas fa-handshake" style={{ marginRight: '6px' }}></i> Corporate Engagement
              </h4>
              <p>
                Get in touch for TÜBİTAK DDX digital maturity assessments, mathematical optimization, and industrial decision
                support consulting.
              </p>
              <Link href="/en/contact" className="btn btn-sm">
                Get in Touch &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
