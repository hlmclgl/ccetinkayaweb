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

export default function BlogPage() {
  const articles = articlesData as Article[];

  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedArticle = useMemo(() => {
    if (!selectedArticleId) return null;
    return articles.find((a) => a.id === selectedArticleId || a.slug === selectedArticleId) || null;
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
      const target = hash || urlParams.get('yazi') || urlParams.get('id');
      if (target) {
        const found = articles.find(
          (a) => a.id === target || a.slug === target || a.id.replace('art_', '') === target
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
        {/* Sayfa Başlığı */}
        <div className="section-header" id="page-section-header">
          <span className="section-label">Görüşler &amp; Editoryal Notlar</span>
          <h1 className="section-title">Düşünce Yazıları ve Makaleler</h1>
          <p className="section-desc">
            Eğitim teknolojileri, öğrenme analitiği, endüstri 4.0, karar destek sistemleri ve üniversite-sanayi iş birliği
            üzerine kaleme alınmış görüş ve analiz yazıları.
          </p>
        </div>

        {/* 2 Kolonlu Blog Yerleşimi (Ana İçerik + Kenar Çubuğu) */}
        <div className="blog-page-layout">
          {/* Sol Kolon: Yazı Listesi veya Yazı Detayı */}
          <div className="blog-main-col" id="blog-main">
            {/* ================= GÖRÜNÜM 1: BLOG LİSTESİ ================= */}
            {!selectedArticle ? (
              <section id="blog-list-view" aria-label="Blog Yazıları Listesi">
                {/* Kategori Filtre Butonları */}
                <div className="blog-filter-bar" role="tablist" aria-label="Kategoriye Göre Filtrele">
                  <button
                    className={`blog-filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('all')}
                    role="tab"
                    aria-selected={filterCategory === 'all'}
                  >
                    <i className="fas fa-layer-group" style={{ marginRight: '6px' }}></i> Tüm Yazılar ({articles.length})
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'dijital-egitim' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('dijital-egitim')}
                    role="tab"
                    aria-selected={filterCategory === 'dijital-egitim'}
                  >
                    <i className="fas fa-graduation-cap" style={{ marginRight: '6px' }}></i> Dijital Eğitim
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'ogrenme-analitigi' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('ogrenme-analitigi')}
                    role="tab"
                    aria-selected={filterCategory === 'ogrenme-analitigi'}
                  >
                    <i className="fas fa-chart-line" style={{ marginRight: '6px' }}></i> Öğrenme Analitiği
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'akademik-iletisim' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('akademik-iletisim')}
                    role="tab"
                    aria-selected={filterCategory === 'akademik-iletisim'}
                  >
                    <i className="fas fa-bullhorn" style={{ marginRight: '6px' }}></i> Akademik İletişim
                  </button>
                  <button
                    className={`blog-filter-btn ${filterCategory === 'endustri-inovasyon' ? 'active' : ''}`}
                    onClick={() => setFilterCategory('endustri-inovasyon')}
                    role="tab"
                    aria-selected={filterCategory === 'endustri-inovasyon'}
                  >
                    <i className="fas fa-cogs" style={{ marginRight: '6px' }}></i> Endüstri &amp; İnovasyon
                  </button>
                </div>

                {/* Blog Kartları Izgarası */}
                <div className="blog-cards-grid" id="blog-cards-container">
                  {filteredArticles.map((article) => (
                    <article
                      key={article.id}
                      className="blog-post-card"
                      data-id={article.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${article.title} başlıklı yazıyı oku`}
                      onClick={() => openArticle(article.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openArticle(article.id);
                        }
                      }}
                    >
                      <div className="blog-post-card-media">
                        <img src={article.image} alt={article.title} loading="lazy" />
                      </div>
                      <div className="blog-post-card-body">
                        <div className="blog-meta-top">
                          <span className="blog-category-badge">{article.category}</span>
                          <span>
                            <i className="far fa-clock" style={{ marginRight: '4px' }}></i>
                            {article.readTime}
                          </span>
                        </div>
                        <h2 className="blog-card-title">{article.title}</h2>
                        <p className="blog-card-excerpt">{article.excerpt}</p>
                        <div className="blog-card-footer">
                          <span>
                            <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i>
                            {article.date}
                          </span>
                          <span className="blog-read-btn">
                            Yazıyı Oku <i className="fas fa-arrow-right" style={{ marginLeft: '4px' }}></i>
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
                      Bu kategoride henüz yayınlanmış yazı bulunmamaktadır.
                    </div>
                  )}
                </div>

                {/* Editoryal Vurgu Kutusu */}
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
                  <span className="section-label">Açık Erişim İlkesi</span>
                  <h3 style={{ fontSize: '1.3rem', margin: '6px 0 12px 0' }}>Üniversite ile Sanayi Arasında Bilgi Köprüsü</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.75, margin: 0 }}>
                    &ldquo;Üniversiteler; teorik bilginin üretildiği izole merkezler değil, sanayinin sahadaki somut
                    problemleriyle beslenen ve topluma çözüm sunan dinamik ekosistemler olmak durumundadır. Yazılarımızın
                    temel hedefi de bu iki dünya arasında kalıcı ve anlaşılır bir köprü vazifesi görmektir.&rdquo;
                  </p>
                </div>
              </section>
            ) : (
              /* ================= GÖRÜNÜM 2: YAZI DETAYI (READER VIEW) ================= */
              <article id="blog-detail-view" className="article-detail-container" aria-label="Yazı Detayı">
                {/* Geri Dön Butonu */}
                <button
                  className="article-back-btn"
                  id="btn-back-to-list"
                  title="Tüm yazılara geri dön"
                  onClick={closeArticle}
                >
                  <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i> Tüm Blog Yazılarına Dön
                </button>

                {/* Başlık ve Meta Bilgileri */}
                <header className="article-header">
                  <div className="article-header-meta">
                    <span className="blog-category-badge" id="article-detail-category">
                      {selectedArticle.category}
                    </span>
                    <div className="article-header-meta-right">
                      <span id="article-detail-readtime">
                        <i className="far fa-clock" style={{ marginRight: '4px' }}></i> {selectedArticle.readTime}
                      </span>
                      <span className="meta-dot">&bull;</span>
                      <span id="article-detail-date">
                        <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i> {selectedArticle.date}
                      </span>
                    </div>
                  </div>
                  <h1 className="article-title" id="article-detail-title">
                    {selectedArticle.title}
                  </h1>
                </header>

                {/* Kapak Görseli */}
                <div className="article-hero-img-box">
                  <img src={selectedArticle.image} alt={selectedArticle.title} id="article-detail-img" />
                </div>

                {/* Yazı Gövdesi */}
                <div
                  className="article-body-content"
                  id="article-detail-body"
                  dangerouslySetInnerHTML={{ __html: selectedArticle.contentHtml }}
                />

                {/* Yazar Bilgi Şeridi */}
                <div className="article-author-strip">
                  <img
                    src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                    alt="Prof. Dr. Cihan Çetinkaya"
                    className="article-author-avatar"
                  />
                  <div>
                    <div className="article-author-name">Prof. Dr. Cihan Çetinkaya</div>
                    <div className="article-author-title">Bilişim Teknolojileri Anabilim Dalı Başkanı &bull; ATÜ</div>
                  </div>
                </div>

                {/* Sosyal Medya Paylaşım Alanı */}
                <div className="article-share-section" aria-label="Sosyal Medyada Paylaş">
                  <div className="article-share-title">
                    <i className="fas fa-share-alt" style={{ color: 'var(--accent-burgundy)', marginRight: '6px' }}></i>
                    <span>Bu Yazıyı Paylaşın:</span>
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
                      title="LinkedIn'de Paylaş"
                    >
                      <i className="fab fa-linkedin-in" style={{ marginRight: '6px' }}></i> LinkedIn
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        selectedArticle.title
                      )}&url=${encodeURIComponent(
                        typeof window !== 'undefined' ? window.location.href : 'https://www.cihancetinkaya.org'
                      )}`}
                      className="btn-share twitter"
                      id="share-twitter"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="X (Twitter)'da Paylaş"
                    >
                      <i className="fab fa-x-twitter" style={{ marginRight: '6px' }}></i> X (Twitter)
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        `${selectedArticle.title} - ${typeof window !== 'undefined' ? window.location.href : ''}`
                      )}`}
                      className="btn-share whatsapp"
                      id="share-whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp'ta Gönder"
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
                      title="Facebook'ta Paylaş"
                    >
                      <i className="fab fa-facebook-f" style={{ marginRight: '6px' }}></i> Facebook
                    </a>
                    <button
                      type="button"
                      className="btn-share copy"
                      id="share-copy"
                      title="Sayfa bağlantısını panoya kopyala"
                      onClick={handleCopyLink}
                    >
                      <i className={copied ? 'fas fa-check' : 'fas fa-link'} style={{ marginRight: '6px' }}></i>{' '}
                      <span>{copied ? 'Kopyalandı!' : 'Bağlantıyı Kopyala'}</span>
                    </button>
                  </div>
                </div>

                {/* Önceki / Sonraki Yazı Gezinmesi */}
                <nav className="article-nav-grid" id="article-nav-grid" aria-label="Yazı Gezinmesi">
                  {prevArticle && (
                    <button
                      type="button"
                      className="article-nav-card"
                      id="prev-article-btn"
                      onClick={() => openArticle(prevArticle.id)}
                      style={{ textAlign: 'left', background: 'none', border: '1px solid var(--border-line)' }}
                    >
                      <span className="article-nav-label">
                        <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i> Önceki Yazı
                      </span>
                      <span className="article-nav-title">{prevArticle.title}</span>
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
                        Sonraki Yazı <i className="fas fa-arrow-right" style={{ marginLeft: '6px' }}></i>
                      </span>
                      <span className="article-nav-title">{nextArticle.title}</span>
                    </button>
                  )}
                </nav>
              </article>
            )}
          </div>

          {/* Sağ Kolon: Kenar Çubuğu (Sidebar) */}
          <aside className="blog-sidebar" aria-label="Blog Kenar Çubuğu">
            {/* BİLEŞEN 1: Son Blog Yazıları */}
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">
                <i className="fas fa-newspaper" style={{ color: 'var(--accent-burgundy)', marginRight: '8px' }}></i>{' '}
                Son Blog Yazıları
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
                      alt={item.title}
                      style={{ width: '64px', height: '54px', objectFit: 'cover', borderRadius: '4px' }}
                      loading="lazy"
                    />
                    <div>
                      <h4 style={{ fontSize: '0.88rem', margin: '0 0 4px 0', lineHeight: 1.4, color: 'var(--text-main)' }}>
                        {item.title}
                      </h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <i className="far fa-calendar-alt" style={{ marginRight: '4px' }}></i>
                        {item.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BİLEŞEN 2: Yazar Hakkında */}
            <div className="sidebar-widget">
              <div className="sidebar-author-box">
                <img
                  src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                  alt="Prof. Dr. Cihan Çetinkaya"
                  className="sidebar-author-img"
                />
                <h4 className="sidebar-author-name">Prof. Dr. Cihan Çetinkaya</h4>
                <div className="sidebar-author-role">Akademisyen &amp; Kurumsal Yönetim Danışmanı</div>
                <p className="sidebar-author-bio">
                  Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi Bilişim Teknolojileri Anabilim Dalı Başkanı.
                  Yöneylem araştırması, optimizasyon, karar destek sistemleri ve dijital olgunluk modelleri üzerine
                  çalışmalar yürütmektedir.
                </p>
                <Link href="/hakkinda" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                  Özgeçmişi İncele &rarr;
                </Link>
              </div>
            </div>

            {/* BİLEŞEN 3: Konular & Etiketler */}
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">
                <i className="fas fa-tags" style={{ color: 'var(--accent-burgundy)', marginRight: '8px' }}></i> Konu Başlıkları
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
                  Dijital Eğitim
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('ogrenme-analitigi');
                  }}
                >
                  Öğrenme Analitiği
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('akademik-iletisim');
                  }}
                >
                  Akademik İletişim
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('endustri-inovasyon');
                  }}
                >
                  Endüstri 4.0
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('endustri-inovasyon');
                  }}
                >
                  Karar Destek
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('all');
                  }}
                >
                  Optimizasyon
                </button>
                <button
                  type="button"
                  className="sidebar-tag-item"
                  onClick={() => {
                    closeArticle();
                    setFilterCategory('all');
                  }}
                >
                  Üniversite-Sanayi
                </button>
              </div>
            </div>

            {/* BİLEŞEN 4: Kurumsal İş Birliği & Danışmanlık CTA */}
            <div className="sidebar-cta-card">
              <h4>
                <i className="fas fa-handshake" style={{ marginRight: '6px' }}></i> Kurumsal İş Birliği
              </h4>
              <p>
                TÜBİTAK DDX dijital olgunluk analizi, matematiksel modelleme ve endüstriyel karar destek danışmanlığı için
                iletişime geçebilirsiniz.
              </p>
              <Link href="/iletisim" className="btn btn-sm">
                İletişime Geçin &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
