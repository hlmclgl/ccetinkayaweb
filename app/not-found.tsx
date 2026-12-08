import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 - Sayfa Bulunamadı | Prof. Dr. Cihan Çetinkaya',
  description:
    'Aradığınız internet sayfası bulunamadı. Prof. Dr. Cihan Çetinkaya resmi web portalı ana sayfasına veya akademik yayınlar, dersler ve iletişim bölümlerine geçiş yapabilirsiniz.',
};

export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <div className="error-page-wrapper">
          <div className="error-hero-box">
            <div className="error-code-badge">
              <i className="fas fa-exclamation-triangle" aria-hidden="true"></i>
              <span>SAYFA BULUNAMADI &bull; HATA 404</span>
            </div>

            <div className="error-number-display" aria-hidden="true">
              <span>4</span>
              <span className="error-icon-accent">
                <i className="fas fa-compass"></i>
              </span>
              <span>4</span>
            </div>

            <h1 className="error-title">Aradığınız Sayfaya Ulaşılamadı</h1>

            <p className="error-desc">
              Ulaşmaya çalıştığınız internet adresi değiştirilmiş, kaldırılmış ya da geçici olarak kullanım dışı kalmış
              olabilir. Dilerseniz ana sayfaya dönebilir veya aşağıdaki hızlı bağlantılar üzerinden aradığınız içeriğe
              ulaşabilirsiniz.
            </p>

            <div className="error-actions">
              <Link href="/" className="btn btn-primary">
                <i className="fas fa-home" style={{ marginRight: '8px' }} aria-hidden="true"></i> Ana Sayfaya Dön
              </Link>
              <Link href="/iletisim" className="btn btn-secondary">
                <i className="fas fa-envelope" style={{ marginRight: '8px' }} aria-hidden="true"></i> İletişime Geçin
              </Link>
            </div>
          </div>

          {/* Hızlı Erişim Kartları */}
          <div className="error-quicklinks-section">
            <div className="error-quicklinks-title">Popüler Bölümler &amp; Hızlı Erişim</div>
            <div className="error-quicklinks-grid">
              <Link href="/hakkinda" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-user-tie"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Özgeçmiş &amp; Biyografi</h4>
                  <p>Akademik geçmiş, idari görevler ve kurumsal tecrübeler</p>
                </div>
              </Link>

              <Link href="/yayinlar" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-book"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Akademik Yayınlar</h4>
                  <p>100+ SCI/Scopus indeksli makale, telif kitaplar ve bildiriler</p>
                </div>
              </Link>

              <Link href="/ders-materyalleri" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Ders Materyalleri</h4>
                  <p>Lisans, yüksek lisans ve doktora ders kaynakları</p>
                </div>
              </Link>

              <Link href="/faaliyetler" className="error-quicklink-card">
                <div className="error-quicklink-icon" aria-hidden="true">
                  <i className="fas fa-briefcase"></i>
                </div>
                <div className="error-quicklink-info">
                  <h4>Kurumsal Faaliyetler</h4>
                  <p>Dijital dönüşüm, Sanayi 4.0 ve Power BI çözümleri</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
