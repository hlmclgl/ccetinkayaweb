'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SiteFooterProps {
  lang?: 'tr' | 'en';
}

export default function SiteFooter({ lang = 'tr' }: SiteFooterProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isEn = lang === 'en' || pathname?.startsWith('/en');
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const closeModal = () => setActiveModal(null);

  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setActiveModal(detail);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('cc-open-legal-modal', handleOpenModal);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('cc-open-legal-modal', handleOpenModal);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (isAdmin) return null;

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Pre-Footer: Kurumsal & Akademik İş Birliği Çağrısı */}
        <div className="footer-cta-card">
          <div className="footer-cta-content">
            <span className="footer-cta-badge">
              <i className="fas fa-handshake" style={{ marginRight: '6px' }}></i>
              {isEn ? 'Academic & Industry Partnership' : 'Akademik & Sektörel Ortaklık'}
            </span>
            <h4 className="footer-cta-title">
              {isEn
                ? 'Corporate Advisory & Scientific Research Collaborations'
                : 'Kurumsal Danışmanlık ve Bilimsel Proje İş Birlikleri'}
            </h4>
            <p className="footer-cta-desc">
              {isEn
                ? 'Feel free to connect for TÜBİTAK DDX Digital Maturity Assessment, Operations Research Modeling, Supply Chain Optimization, and Decision Support Systems.'
                : 'TÜBİTAK DDX Dijital Olgunluk Analizi, Yöneylem Modellemesi, Tedarik Zinciri Optimizasyonu ve Karar Destek Sistemleri için doğrudan iletişime geçebilirsiniz.'}
            </p>
          </div>
          <div className="footer-cta-actions">
            <Link
              href={isEn ? '/en/contact' : '/iletisim'}
              className="footer-cta-btn footer-cta-btn-primary"
            >
              <i className="fas fa-calendar-check" style={{ marginRight: '6px' }}></i>
              {isEn ? 'Appointment & Contact →' : 'Randevu & İletişim →'}
            </Link>
            <Link
              href={isEn ? '/en/activities' : '/faaliyetler'}
              className="footer-cta-btn footer-cta-btn-outline"
            >
              <i className="fas fa-briefcase" style={{ marginRight: '6px' }}></i>
              {isEn ? 'Advisory Domains' : 'Danışmanlık Alanları'}
            </Link>
          </div>
        </div>

        {/* Ana Footer Sütunları (4 Kolon) */}
        <div className="footer-top">
          {/* 1. Kolon: Kimlik, Unvan ve Akademik Profiller */}
          <div className="footer-col footer-col-brand">
            <div className="footer-brand-title">Prof. Dr. Cihan Çetinkaya</div>
            <div className="footer-brand-subtitle">
              {isEn ? 'Academician • Strategic Advisor' : 'Akademisyen • Stratejik Danışman'}
            </div>
            <p className="footer-brand-text">
              {isEn
                ? 'Conducting advanced academic research and corporate consultancy in multi-criteria decision making (MCDM), operations research, logistics optimization, and business intelligence at Adana Alparslan Türkeş Science and Technology University.'
                : 'Akademik bilgi birikimini sanayinin dinamikleriyle birleştirerek; dijital dönüşüm, veriye dayalı yönetim ve çok kriterli karar modelleri alanlarında kurumlara stratejik çözümler sunmaktadır.'}
            </p>
            <div className="footer-social-links">
              <a
                href="https://www.linkedin.com/in/cihancetinkaya"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="mailto:ccetinkaya@atu.edu.tr"
                className="footer-social-btn"
                aria-label={isEn ? 'Institutional Email' : 'Kurumsal E-posta'}
                title="ccetinkaya@atu.edu.tr"
              >
                <i className="fas fa-envelope"></i>
              </a>
              <a
                href="https://scholar.google.com/citations?user=ra4B_88AAAAJ&hl=tr&oi=ao"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Google Scholar"
                title="Google Scholar"
              >
                <i className="fas fa-graduation-cap"></i>
              </a>
              <a
                href="https://www.researchgate.net/profile/Cihan-Cetinkaya-2"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="ResearchGate"
                title="ResearchGate"
              >
                <i className="fab fa-researchgate"></i>
              </a>
              <a
                href="https://orcid.org/0000-0002-5899-8438"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="ORCID"
                title="ORCID"
              >
                <i className="fab fa-orcid"></i>
              </a>
            </div>
          </div>

          {/* 2. Kolon: Hızlı Bağlantılar */}
          <div className="footer-col">
            <h5>{isEn ? 'Quick Links' : 'Hızlı Bağlantılar'}</h5>
            <ul className="footer-menu">
              <li>
                <Link href={isEn ? '/en' : '/'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Home' : 'Anasayfa'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/about' : '/hakkinda'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'About & CV' : 'Hakkımda'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/gallery' : '/galeri'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Photo Gallery' : 'Fotoğraf Galerisi'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/activities' : '/faaliyetler'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Activities & Events' : 'Faaliyetler'}
                </Link>
              </li>
              <li>
                <Link
                  href={isEn ? '/en/contact' : '/iletisim'}
                  className="footer-bottom-contact-link"
                >
                  <i className="fas fa-paper-plane"></i> {isEn ? 'Contact Form →' : 'İletişim Formu →'}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Kolon: Akademik */}
          <div className="footer-col">
            <h5>{isEn ? 'Academic' : 'Akademik'}</h5>
            <ul className="footer-menu">
              <li>
                <Link href={isEn ? '/en/publications' : '/yayinlar'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Publications' : 'Akademik Yayınlar'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/courses' : '/ders-materyalleri'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Course Materials' : 'Ders Materyalleri'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/articles' : '/yazilar'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Articles & Blog' : 'Düşünce Yazıları & Blog'}
                </Link>
              </li>
              <li>
                <Link href={isEn ? '/en/contact#student-hours' : '/iletisim#ogrenci-gorusme'}>
                  <i className="fas fa-chevron-right"></i> {isEn ? 'Student Office Hours' : 'Öğrenci Görüşme Saatleri'}
                </Link>
              </li>
              <li>
                <a href="https://www.atu.edu.tr" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-external-link-alt"></i> {isEn ? 'ATU Official Portal' : 'ATÜ Resmi Web Portalı'}
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Kolon: Kurumsal İletişim */}
          <div className="footer-col">
            <h5>{isEn ? 'Corporate Communications' : 'Kurumsal İletişim'}</h5>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <i className="fas fa-map-marker-alt footer-contact-icon"></i>
                <div>
                  <strong>{isEn ? 'Campus:' : 'Kampüs:'}</strong>
                  <br />
                  Balcalı Mah. Güney Kampüs 10 Sokak No:1U
                  <br />
                  Sarıçam / ADANA {isEn ? '/ TÜRKİYE' : ''}
                </div>
              </div>
              <div className="footer-contact-item">
                <i className="fas fa-envelope footer-contact-icon"></i>
                <div>
                  <strong>{isEn ? 'Email:' : 'E-posta:'}</strong>
                  <br />
                  <a href="mailto:ccetinkaya@atu.edu.tr">ccetinkaya@atu.edu.tr</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <i className="fas fa-door-open footer-contact-icon"></i>
                <div>
                  <strong>{isEn ? 'Office:' : 'Ofis:'}</strong>
                  <br />
                  <span>{isEn ? 'Dept. of Management Information Systems' : 'Bilişim Teknolojileri ABD Bşk.'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alt Telif & Yasal Linkler */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; 2026 Prof. Dr. Cihan Çetinkaya. {isEn ? 'All Rights Reserved.' : 'Tüm Hakları Saklıdır.'}
          </div>
          <div
            className="footer-legal-links"
            style={{ display: 'flex', gap: '15px', fontSize: '0.85rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}
          >
            <button
              type="button"
              className="legal-link-trigger"
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
              onClick={() => setActiveModal('privacy')}
            >
              {isEn ? 'Privacy & Cookie Policy' : 'Gizlilik ve Çerez Politikası'}
            </button>
            <span className="legal-bullet">&bull;</span>
            <button
              type="button"
              className="legal-link-trigger"
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
              onClick={() => setActiveModal('kvkk')}
            >
              {isEn ? 'Data Protection Notice (KVKK)' : 'KVKK Aydınlatma Metni'}
            </button>
            <span className="legal-bullet">&bull;</span>
            <button
              type="button"
              className="legal-link-trigger"
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
              onClick={() => setActiveModal('terms')}
            >
              {isEn ? 'Terms of Use & Copyright Notice' : 'Kullanım Koşulları ve Yasal Uyarı'}
            </button>
            <span className="legal-bullet">&bull;</span>
            <button
              type="button"
              className="legal-link-trigger cookie-manage-footer-btn"
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
              onClick={() => setActiveModal('cookies')}
            >
              <i className="fas fa-cookie-bite" style={{ marginRight: '4px' }}></i>
              {isEn ? 'Cookie Settings' : 'Çerez Yönetimi'}
            </button>
          </div>
        </div>
      </div>

      {/* ================= YASAL MODALLAR ================= */}

      {/* 1. Gizlilik ve Çerez Politikası Modal */}
      {activeModal === 'privacy' && (
        <div className="legal-modal-overlay active" role="dialog" aria-modal="true">
          <div className="legal-modal-card">
            <div className="legal-modal-header">
              <div className="legal-modal-header-info">
                <i className="fas fa-cookie-bite legal-modal-header-icon"></i>
                <div>
                  <h3 className="legal-modal-title">
                    {isEn ? 'Privacy & Cookie Policy' : 'Gizlilik ve Çerez Politikası'}
                  </h3>
                  <span className="legal-modal-date">{isEn ? 'Last Updated: 2026' : 'Son Güncelleme: 2026'}</span>
                </div>
              </div>
              <button type="button" className="legal-modal-close" onClick={closeModal} aria-label="Close">
                &times;
              </button>
            </div>
            <div className="legal-modal-body">
              <h4>1. {isEn ? 'Purpose and Scope' : 'Amaç ve Kapsam'}</h4>
              <p>
                {isEn
                  ? 'This Privacy and Cookie Policy is designed to protect the privacy of visitors to the official academic portal of Prof. Dr. Cihan Çetinkaya, ensure information security, and explain technical cookie usage principles transparently.'
                  : "İşbu Gizlilik ve Çerez Politikası, Prof. Dr. Cihan Çetinkaya'ya ait resmi akademik ve kurumsal web portalını ziyaret eden kullanıcıların mahremiyetini korumak, veri güvenliğini sağlamak ve teknik çerez kullanım esaslarını şeffaflıkla açıklamak amacıyla hazırlanmıştır."}
              </p>

              <h4>2. {isEn ? 'Cookies and Purposes' : 'Çerezler (Cookies) ve Kullanım Amaçları'}</h4>
              <p>
                {isEn
                  ? 'Our website utilizes minimal technical cookies to provide an optimized browsing experience and remember user preferences:'
                  : 'Web sitemizde ziyaretçilerimizin kullanıcı deneyimini iyileştirmek, sayfalar arası gezinmeyi optimize etmek ve sistem tercihlerini hatırlamak amacıyla sınırlı düzeyde teknik çerezler kullanılmaktadır:'}
              </p>
              <ul>
                <li>
                  <strong>{isEn ? 'Essential Cookies:' : 'Zorunlu ve Teknik Çerezler:'}</strong>{' '}
                  {isEn
                    ? 'Necessary for the proper functioning of the site, secure page rendering, and accessibility standards.'
                    : 'Web sitesinin temel fonksiyonlarının eksiksiz çalışabilmesi, sayfaların güvenli yüklenmesi ve erişilebilirlik gereksinimlerinin karşılanması için gereklidir.'}
                </li>
                <li>
                  <strong>{isEn ? 'Functional Preferences:' : 'İşlevsel Tercih Çerezleri (Koyu/Açık Tema):'}</strong>{' '}
                  {isEn
                    ? 'Remembers your light/dark mode preference via local storage (localStorage).'
                    : 'Ziyaretçinin seçtiği arayüz temasını (aydınlık/karanlık mod) hatırlamak üzere tarayıcınızın yerel depolama (localStorage) biriminde saklanır.'}
                </li>
                <li>
                  <strong>{isEn ? 'Performance Optimization:' : 'Performans ve Hız Optimizasyonu:'}</strong>{' '}
                  {isEn
                    ? 'Facilitates client-side caching of fonts, icons, and stylesheets to accelerate page load times.'
                    : 'Sayfa varlıklarının (fontlar, CSS ve grafik öğeleri) önbelleğe alınarak web sitesinin yüksek hızda açılmasını sağlar.'}
                </li>
              </ul>
            </div>
            <div className="legal-modal-footer">
              <button type="button" className="btn btn-primary" onClick={closeModal}>
                {isEn ? 'I Understand' : 'Anladım ve Kapat'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. KVKK Aydınlatma Metni Modal */}
      {activeModal === 'kvkk' && (
        <div className="legal-modal-overlay active" role="dialog" aria-modal="true">
          <div className="legal-modal-card">
            <div className="legal-modal-header">
              <div className="legal-modal-header-info">
                <i className="fas fa-user-shield legal-modal-header-icon"></i>
                <div>
                  <h3 className="legal-modal-title">
                    {isEn ? 'Data Protection Notice' : 'KVKK Aydınlatma Metni'}
                  </h3>
                  <span className="legal-modal-date">
                    {isEn ? 'Information Under Law No. 6698 (KVKK)' : '6698 Sayılı Kanun Kapsamında Bilgilendirme'}
                  </span>
                </div>
              </div>
              <button type="button" className="legal-modal-close" onClick={closeModal} aria-label="Close">
                &times;
              </button>
            </div>
            <div className="legal-modal-body">
              <h4>1. {isEn ? 'Data Controller' : 'Veri Sorumlusu'}</h4>
              <p>
                {isEn
                  ? 'In accordance with Personal Data Protection regulations, Prof. Dr. Cihan Çetinkaya (Adana Alparslan Türkeş Science and Technology University) acts as the data controller and pays utmost attention to lawful data processing.'
                  : '6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, veri sorumlusu sıfatıyla Prof. Dr. Cihan Çetinkaya olarak; kişisel verilerinizin güvenliğine ve hukuka uygun şekilde işlenmesine azami hassasiyet göstermekteyiz.'}
              </p>

              <h4>2. {isEn ? 'Processed Data Categories' : 'İşlenen Kişisel Veriler ve Toplama Yöntemleri'}</h4>
              <p>
                {isEn
                  ? 'Information submitted through the contact and appointment form (name, email, phone, message) is processed strictly for academic inquiries, student supervision, and corporate advisory coordination.'
                  : 'Web sitesinde bulunan iletişim ve randevu formu veya doğrudan e-posta ile tarafımıza iletilen ad, soyad, unvan, e-posta, telefon ve talep konuları meşru akademik ve kurumsal iş birliği amaçlarıyla işlenmektedir.'}
              </p>
            </div>
            <div className="legal-modal-footer">
              <button type="button" className="btn btn-primary" onClick={closeModal}>
                {isEn ? 'Understood & Close' : 'Bilgilendim ve Kapat'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Kullanım Koşulları ve Yasal Uyarı Modal */}
      {activeModal === 'terms' && (
        <div className="legal-modal-overlay active" role="dialog" aria-modal="true">
          <div className="legal-modal-card">
            <div className="legal-modal-header">
              <div className="legal-modal-header-info">
                <i className="fas fa-balance-scale legal-modal-header-icon"></i>
                <div>
                  <h3 className="legal-modal-title">
                    {isEn ? 'Terms of Use & Copyright Notice' : 'Kullanım Koşulları ve Yasal Telif Uyarısı'}
                  </h3>
                  <span className="legal-modal-date">
                    {isEn ? 'Intellectual Property Protection' : '5846 Sayılı FSEK Kapsamında Koruma'}
                  </span>
                </div>
              </div>
              <button type="button" className="legal-modal-close" onClick={closeModal} aria-label="Close">
                &times;
              </button>
            </div>
            <div className="legal-modal-body">
              <h4>1. {isEn ? 'Intellectual Property' : 'Telif Hakları ve Fikri Mülkiyet'}</h4>
              <p>
                {isEn
                  ? 'All text, lecture materials, syllabi, optimization models, articles, algorithms, and photographs on this web portal are legally protected under intellectual property legislation.'
                  : 'Bu web sitesinde yer alan tüm yazılı metinler, bilimsel makale özetleri, sunum slaytları, ders notları, optimizasyon modelleri, algoritmalar, fotoğraflar ve grafik tasarımlar 5846 Sayılı Fikir ve Sanat Eserleri Kanunu ile korunmaktadır.'}
              </p>
              <h4>2. {isEn ? 'Fair Use & Citation' : 'Akademik Atıf ve Bilimsel Adil Kullanım'}</h4>
              <p>
                {isEn
                  ? 'Scientific articles and insights may be cited with appropriate reference to "Prof. Dr. Cihan Çetinkaya" conforming to standard academic citation guidelines (APA, IEEE, Harvard).'
                  : 'Web sitesinde sunulan bilimsel araştırmalar ve düşünce yazıları; eğitim ve akademik araştırma gayesiyle, "Prof. Dr. Cihan Çetinkaya" ismi kaynak gösterilmek şartıyla iktibas edilebilir.'}
              </p>
            </div>
            <div className="legal-modal-footer">
              <button type="button" className="btn btn-primary" onClick={closeModal}>
                {isEn ? 'Read & Close' : 'Koşulları Okudum ve Kapat'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Çerez Ayarları Modalı */}
      {activeModal === 'cookies' && (
        <div className="legal-modal-overlay active" role="dialog" aria-modal="true">
          <div className="legal-modal-card">
            <div className="legal-modal-header">
              <div className="legal-modal-header-info">
                <i className="fas fa-sliders-h legal-modal-header-icon"></i>
                <div>
                  <h3 className="legal-modal-title">
                    {isEn ? 'Cookie Preferences & Management' : 'Çerez Tercihleri ve Yönetimi'}
                  </h3>
                  <span className="legal-modal-date">
                    {isEn ? 'Personalized Privacy Settings' : 'Kişiselleştirilmiş Gizlilik Ayarları'}
                  </span>
                </div>
              </div>
              <button type="button" className="legal-modal-close" onClick={closeModal} aria-label="Close">
                &times;
              </button>
            </div>
            <div className="legal-modal-body">
              <p style={{ marginBottom: '16px' }}>
                {isEn
                  ? 'Review the cookie categories used across our web portal and customize your preferences below.'
                  : 'Web sitemizde kullanılan çerez kategorilerini aşağıdan inceleyebilir ve tercihlerinizi özelleştirebilirsiniz.'}
              </p>

              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h4 className="cookie-category-title">
                      {isEn ? 'Essential Technical Cookies' : 'Zorunlu Teknik Çerezler'}
                    </h4>
                    <span className="cookie-badge badge-required">{isEn ? 'Always Active' : 'Daima Aktif'}</span>
                  </div>
                  <label className="cookie-switch">
                    <input type="checkbox" checked disabled readOnly />
                    <span className="cookie-slider"></span>
                  </label>
                </div>
                <p className="cookie-category-desc">
                  {isEn
                    ? 'Strictly required for basic security, page navigation, and theme storage in localStorage.'
                    : 'Sitenin güvenli çalışması, sayfalar arası gezinme ve seçtiğiniz arayüz temasının hatırlanması için kesinlikle gereklidir.'}
                </p>
              </div>

              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h4 className="cookie-category-title">
                      {isEn ? 'Functional & Performance Storage' : 'İşlevsel Tercih ve Performans Çerezleri'}
                    </h4>
                    <span className="cookie-badge badge-optional">{isEn ? 'Optional' : 'İsteğe Bağlı'}</span>
                  </div>
                  <label className="cookie-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="cookie-slider"></span>
                  </label>
                </div>
                <p className="cookie-category-desc">
                  {isEn
                    ? 'Caches fonts, icons, and layout styles in the browser to accelerate loading performance.'
                    : 'Font ve stil varlıklarının tarayıcı önbelleğinde saklanarak sitenin daha hızlı açılmasını sağlar.'}
                </p>
              </div>
            </div>
            <div className="legal-modal-footer" style={{ gap: '10px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  try {
                    localStorage.setItem('cc_cookie_consent', 'custom');
                  } catch {
                    // ignore
                  }
                  window.dispatchEvent(new Event('cc-cookie-consent-saved'));
                  closeModal();
                }}
              >
                {isEn ? 'Save Choices' : 'Seçimleri Kaydet'}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  try {
                    localStorage.setItem('cc_cookie_consent', 'all');
                  } catch {
                    // ignore
                  }
                  window.dispatchEvent(new Event('cc-cookie-consent-saved'));
                  closeModal();
                }}
              >
                {isEn ? 'Accept All' : 'Tümünü Kabul Et'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
