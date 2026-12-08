import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kurumsal Faaliyetler, Danışmanlık & Eğitimler | Prof. Dr. Cihan Çetinkaya',
  description:
    'Prof. Dr. Cihan Çetinkaya kurumsal faaliyetleri ve danışmanlık hizmetleri. Power BI iş zekası, tedarik zinciri optimizasyonu, yöneticiler için yapay zeka, TÜBİTAK DDX dijital olgunluk analizi ve Sanayi 4.0 çözümleri.',
};

export default function ActivitiesPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Stratejik Yetkinlikler &amp; Çözümler</span>
          <h1 className="section-title">Kurumsal Faaliyetler, Danışmanlık ve Yönetici Eğitimleri</h1>
          <p className="section-desc">
            Şirketlerin stratejik ve operasyonel kararlarını sezgilerden kurtarıp matematiksel, ölçülebilir ve analitik
            temellere oturtan danışmanlık hizmetleri.
          </p>
        </div>

        {/* 6 Kurumsal Faaliyet Alanı (Görsel Kapaklı) */}
        <div className="grid-services" style={{ marginBottom: '60px' }}>
          {/* 1. Power BI */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Lukas Blazek.webp" alt="Veri Analitiği ve İş Zekası (Power BI)" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">İş Zekası &amp; Raporlama</div>
              <h2 className="service-title">Veri Analitiği ve İş Zekası (Power BI)</h2>
              <p className="service-desc">
                Şirket içi ERP, CRM ve operasyonel verilerin birleştirilerek tepe yönetim için anlık karar içgörüsü
                sağlayan interaktif yönetici panellerine (Dashboard) dönüştürülmesi.
              </p>
              <ul className="service-features">
                <li>Veri ambarı mimarisi ve DAX modelleme</li>
                <li>Satış, üretim ve finans KPI tasarımı</li>
                <li>Kurumsal ekiplere uygulamalı Power BI eğitimi</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>

          {/* 2. Yapay Zeka */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Igor Omilaev.webp" alt="Yöneticiler İçin Yapay Zeka" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Stratejik Teknoloji</div>
              <h2 className="service-title">Yöneticiler İçin Yapay Zeka</h2>
              <p className="service-desc">
                Üretken yapay zeka, makine öğrenmesi algoritmaları ve veri analitiği teknolojilerinin şirketlerin
                stratejik karar mekanizmalarına entegre edilmesi.
              </p>
              <ul className="service-features">
                <li>Şirkete özel yapay zeka kullanım senaryoları</li>
                <li>Yapay zeka araçlarının iş süreçlerine adaptasyonu</li>
                <li>C-Level strateji ve teknoloji yatırım danışmanlığı</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>

          {/* 3. Tedarik Zinciri */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by CHUTTERSNAP.webp" alt="Tedarik Zinciri Optimizasyonu" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Lojistik &amp; Ağ Tasarımı</div>
              <h2 className="service-title">Tedarik Zinciri Optimizasyonu</h2>
              <p className="service-desc">
                Lojistik ağlarının envanter, taşıma ve depo maliyetlerini minimize edecek şekilde matematiksel olarak
                modellenmesi ve operasyonel verimliliğin artırılması.
              </p>
              <ul className="service-features">
                <li>Lojistik merkez ve depo yeri seçimi</li>
                <li>Dağıtım ağı ve araç rotalama optimizasyonu</li>
                <li>Sürdürülebilir yeşil tedarik zinciri modelleri</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>

          {/* 4. Dijital Olgunluk Analizi */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Homa Appliances.webp" alt="Dijital Olgunluk Analizi" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Dönüşüm Metodolojisi</div>
              <h2 className="service-title">Dijital Olgunluk Analizi (TÜBİTAK DDX)</h2>
              <p className="service-desc">
                TÜBİTAK DDX Dijital Dönüşüm modeli ve uluslararası standartlar ışığında şirketin mevcut teknolojik
                yetkinliklerinin tespiti ve öncelikli yol haritasının kurgulanması.
              </p>
              <ul className="service-features">
                <li>Kurumsal süreçlerin dijital olgunluk puanlaması</li>
                <li>Önceliklendirilmiş teknoloji yatırım planı</li>
                <li>Teşvik ve fon kaynaklarına uyumlu proje tasarımı</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>

          {/* 5. Sanayi 4.0 */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Homa Appliances (1).webp" alt="Sanayi 4.0 Entegrasyonu" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Akıllı İmalat Sistemleri</div>
              <h2 className="service-title">Sanayi 4.0 Entegrasyonu</h2>
              <p className="service-desc">
                Geleneksel üretim hatlarının veri toplayan, karar üreten ve kestirimci analiz yapabilen akıllı üretim
                ortamlarına dönüştürülmesi.
              </p>
              <ul className="service-features">
                <li>Fabrika içi IoT ve sensör veri mimarisi</li>
                <li>Kestirimci bakım ve duruş analitiği</li>
                <li>Mali ve teknik fizibilite raporlaması</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>

          {/* 6. Kurumsal Eğitim & Mentörlük */}
          <article className="service-card">
            <div className="service-card-media">
              <img src="/assets/img/Image by Kenny Eliason.webp" alt="Eğitim ve Mentörlük" />
            </div>
            <div className="service-card-body">
              <div className="service-badge">Yönetici Gelişimi</div>
              <h2 className="service-title">Eğitim ve Yönetici Mentörlüğü</h2>
              <p className="service-desc">
                Üst düzey yöneticiler, departman müdürleri ve analist ekipleri için karar bilimi, veri odaklı yönetim ve
                stratejik planlama atölyeleri.
              </p>
              <ul className="service-features">
                <li>Gerçek iş vakalarıyla uygulamalı çalışmalar</li>
                <li>Çok kriterli karar simülasyonları</li>
                <li>Birebir yönetici ve girişimci mentörlüğü</li>
              </ul>
              <Link href="/iletisim" className="service-link">
                Bilgi &amp; Proje Talebi &rarr;
              </Link>
            </div>
          </article>
        </div>

        {/* Danışmanlık Metodolojisi */}
        <div className="methodology-box" style={{ marginBottom: '60px' }}>
          <span className="section-label">Bilimsel Yaklaşım</span>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>4 Aşamalı Danışmanlık Metodolojisi</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '680px' }}>
            Sürecin başından sonuna kadar şeffaf, ölçülebilir ve kurum kültürüne uyumlu bir çalışma planı işletilmektedir.
          </p>

          <div className="methodology-steps">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3 className="step-title">Teşhis &amp; Veri Analizi</h3>
              <p className="step-desc">
                Mevcut süreçlerin incelenmesi, veri kaynaklarının tespiti ve dar boğazların analitik olarak haritalandırılması.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <h3 className="step-title">Model Kurgusu</h3>
              <p className="step-desc">
                Kurumun ihtiyaçlarına özel çok kriterli karar matrislerinin ve algoritmik modellerin matematiksel tasarımı.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <h3 className="step-title">Pilot Uygulama</h3>
              <p className="step-desc">
                Geliştirilen sistemlerin seçilmiş birimlerde test edilmesi, parametre optimizasyonu ve geri bildirim revizyonu.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">04</div>
              <h3 className="step-title">Entegrasyon &amp; Eğitim</h3>
              <p className="step-desc">
                Sistemin tüm kuruma yaygınlaştırılması, iç ekiplerin yetkinleştirilmesi ve sürekli izleme mekanizmasının teslimi.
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
              <span>SANAYİ &amp; AKADEMİ İŞ BİRLİKLERİ</span>
            </div>
            <h2 id="sec-partners-title" className="partners-main-title">
              Kurumsal Referanslar ve Çözüm Ortakları
            </h2>
            <p className="partners-lead-desc">
              Dijital dönüşüm, büyük veri analitiği, tedarik zinciri optimizasyonu ve karar destek sistemlerinde birlikte
              katma değer ürettiğimiz seçkin sanayi ve kamu kuruluşları.
            </p>
          </div>
        </div>

        <div className="marquee-container" aria-label="Referans ve iş birliği yapılan kurumlar kayan şeridi">
          <div className="marquee-track">
            {/* 1. TBD */}
            <div className="partner-card" title="Türkiye Bilişim Derneği">
              <div className="partner-card-media">
                <img src="/assets/img/TBD_Logo_256x256.webp" alt="Türkiye Bilişim Derneği (TBD)" loading="lazy" />
              </div>
            </div>

            {/* 2. TEMSA */}
            <div className="partner-card" title="TEMSA Ulaşım Çözümleri - Dijital Dönüşüm">
              <div className="partner-card-media">
                <img src="/assets/img/temsa-logo.webp" alt="TEMSA Ulaşım Çözümleri" loading="lazy" />
              </div>
            </div>

            {/* 3. MORVEN */}
            <div className="partner-card" title="Morven - Karar Destek & ERP Sistemleri">
              <div className="partner-card-media">
                <img src="/assets/img/morven-logo-black.webp" alt="Morven" loading="lazy" />
              </div>
            </div>

            {/* 4. ŞÖLEN */}
            <div className="partner-card" title="Şölen Çikolata & İmalat - Tedarik Zinciri & Süreç Analitiği">
              <div className="partner-card-media">
                <img src="/assets/img/solen-logo.webp" alt="Şölen Çikolata" loading="lazy" />
              </div>
            </div>

            {/* 5. ALTEK */}
            <div className="partner-card" title="Altek Endüstriyel Yapı Market">
              <div className="partner-card-media">
                <img src="/assets/img/altek-logo.webp" alt="Altek Endüstriyel Yapı Market" loading="lazy" />
              </div>
            </div>

            {/* 6. SEYTİM */}
            <div className="partner-card" title="SEYTİM - Seyhan Teknoloji ve İnovasyon Merkezi">
              <div className="partner-card-media">
                <img
                  src="/assets/img/seytim-logo-transparent.webp"
                  alt="SEYTİM Teknoloji ve İnovasyon Merkezi"
                  loading="lazy"
                />
              </div>
            </div>

            {/* ========== Kesintisiz Sonsuz Döngü Tekrarı ========== */}
            <div className="partner-card" title="Türkiye Bilişim Derneği" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/TBD_Logo_256x256.webp" alt="Türkiye Bilişim Derneği (TBD)" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="TEMSA Ulaşım Çözümleri - Dijital Dönüşüm" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/temsa-logo.webp" alt="TEMSA Ulaşım Çözümleri" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="Morven - Karar Destek & ERP Sistemleri" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/morven-logo-black.webp" alt="Morven" loading="lazy" />
              </div>
            </div>

            <div
              className="partner-card"
              title="Şölen Çikolata & İmalat - Tedarik Zinciri & Süreç Analitiği"
              aria-hidden="true"
            >
              <div className="partner-card-media">
                <img src="/assets/img/solen-logo.webp" alt="Şölen Çikolata" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="Altek Endüstriyel Yapı Market" aria-hidden="true">
              <div className="partner-card-media">
                <img src="/assets/img/altek-logo.webp" alt="Altek Endüstriyel Yapı Market" loading="lazy" />
              </div>
            </div>

            <div className="partner-card" title="SEYTİM - Seyhan Teknoloji ve İnovasyon Merkezi" aria-hidden="true">
              <div className="partner-card-media">
                <img
                  src="/assets/img/seytim-logo-transparent.webp"
                  alt="SEYTİM Teknoloji ve İnovasyon Merkezi"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= Premium Kurumsal Güven ve Yetkinlik Vitrini ================= */}
        <div className="container">
          <div className="partners-premium-showcase">
            {/* 1. Sanayi Danışmanlığı */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-briefcase" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Kurumsal Deneyim</span>
                <h4 className="premium-trust-title">15+ Yıllık Sanayi Danışmanlığı</h4>
                <p className="premium-trust-desc">Stratejik Karar &amp; Operasyonel Dönüşüm</p>
              </div>
            </div>

            {/* 2. Matematiksel Modelleme & Optimizasyon */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-project-diagram" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Analitik Yetkinlik</span>
                <h4 className="premium-trust-title">Matematiksel Modelleme &amp; Optimizasyon</h4>
                <p className="premium-trust-desc">Çok Kriterli Karar Verme &amp; Algoritma</p>
              </div>
            </div>

            {/* 3. Ödüllü Dijital Dönüşüm Modelleri */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-award" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">TÜBİTAK DDX &amp; TBD</span>
                <h4 className="premium-trust-title">Ödüllü Dijital Dönüşüm Modelleri</h4>
                <p className="premium-trust-desc">Ulusal Bilişim &amp; Dijital Olgunluk Tescili</p>
              </div>
            </div>

            {/* 4. Kamu & Özel Sektör İş Birlikleri */}
            <div className="premium-trust-card">
              <div className="premium-trust-icon-box">
                <i className="fas fa-handshake" aria-hidden="true"></i>
              </div>
              <div className="premium-trust-content">
                <span className="premium-trust-tag">Entegre Ekosistem</span>
                <h4 className="premium-trust-title">Kamu &amp; Özel Sektör İş Birlikleri</h4>
                <p className="premium-trust-desc">Üniversite-Sanayi Ortak Çözüm Mimarisi</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
