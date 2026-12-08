'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SiteHeaderProps {
  lang?: 'tr' | 'en';
}

export default function SiteHeader({ lang = 'tr' }: SiteHeaderProps) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownAbout, setDropdownAbout] = useState(false);
  const [dropdownAcademic, setDropdownAcademic] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const isEn = lang === 'en' || pathname.startsWith('/en');

  // Theme synchronization
  useEffect(() => {
    const savedTheme = localStorage.getItem('cc_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      setTheme('dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      setTheme('light');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('cc_theme', nextTheme);
    setTheme(nextTheme);
  };

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownAbout(false);
    setDropdownAcademic(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path === '/en' && pathname === '/en') return true;
    if (path !== '/' && path !== '/en' && pathname.startsWith(path)) return true;
    return false;
  };

  // Switcher target path mapping
  const getOppositePath = () => {
    const trToEnMap: Record<string, string> = {
      '/': '/en',
      '/hakkinda': '/en/about',
      '/galeri': '/en/gallery',
      '/yayinlar': '/en/publications',
      '/ders-materyalleri': '/en/courses',
      '/faaliyetler': '/en/activities',
      '/yazilar': '/en/articles',
      '/iletisim': '/en/contact',
    };

    const enToTrMap: Record<string, string> = {
      '/en': '/',
      '/en/about': '/hakkinda',
      '/en/gallery': '/galeri',
      '/en/publications': '/yayinlar',
      '/en/courses': '/ders-materyalleri',
      '/en/activities': '/faaliyetler',
      '/en/articles': '/yazilar',
      '/en/contact': '/iletisim',
    };

    if (isEn) {
      return enToTrMap[pathname] || '/';
    } else {
      return trToEnMap[pathname] || '/en';
    }
  };

  const trLinks = {
    home: '/',
    about: '/hakkinda',
    gallery: '/galeri',
    publications: '/yayinlar',
    courses: '/ders-materyalleri',
    activities: '/faaliyetler',
    articles: '/yazilar',
    contact: '/iletisim',
  };

  const enLinks = {
    home: '/en',
    about: '/en/about',
    gallery: '/en/gallery',
    publications: '/en/publications',
    courses: '/en/courses',
    activities: '/en/activities',
    articles: '/en/articles',
    contact: '/en/contact',
  };

  const links = isEn ? enLinks : trLinks;

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href={links.home} className="brand-link" aria-label="Prof. Dr. Cihan Çetinkaya">
          <span className="brand-title">Prof. Dr. Cihan Çetinkaya</span>
          <span className="brand-sub">
            {isEn ? 'Academician • Strategic Advisor' : 'Akademisyen • Stratejik Danışman'}
          </span>
        </Link>

        <nav aria-label={isEn ? 'Main Navigation' : 'Ana Dolaşım'}>
          <ul className={`nav-menu ${mobileOpen ? 'active' : ''}`} id="nav-menu">
            <li className="nav-item">
              <Link
                href={links.home}
                className={isActive(links.home) ? 'active' : ''}
              >
                {isEn ? 'Home' : 'Anasayfa'}
              </Link>
            </li>

            {/* Hakkımda / About Dropdown */}
            <li className={`nav-item has-dropdown ${dropdownAbout ? 'mobile-open' : ''} ${isActive(links.about) || isActive(links.gallery) ? 'active' : ''}`}>
              <button
                type="button"
                className="dropdown-toggle-btn"
                aria-expanded={dropdownAbout}
                onClick={() => setDropdownAbout(!dropdownAbout)}
              >
                <span>{isEn ? 'About' : 'Hakkımda'}</span>
                <svg className="dropdown-icon" viewBox="0 0 10 6">
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className="dropdown-menu" role="menu">
                <li className="dropdown-item" role="none">
                  <Link
                    href={links.about}
                    className={isActive(links.about) ? 'active' : ''}
                    role="menuitem"
                  >
                    {isEn ? 'Biography & CV' : 'Özgeçmiş & Biyografi'}
                  </Link>
                </li>
                <li className="dropdown-item" role="none">
                  <Link
                    href={links.gallery}
                    className={isActive(links.gallery) ? 'active' : ''}
                    role="menuitem"
                  >
                    {isEn ? 'Photo Gallery' : 'Fotoğraf Galerisi'}
                  </Link>
                </li>
              </ul>
            </li>

            {/* Akademik / Academic Dropdown */}
            <li className={`nav-item has-dropdown ${dropdownAcademic ? 'mobile-open' : ''} ${isActive(links.publications) || isActive(links.courses) ? 'active' : ''}`}>
              <button
                type="button"
                className="dropdown-toggle-btn"
                aria-expanded={dropdownAcademic}
                onClick={() => setDropdownAcademic(!dropdownAcademic)}
              >
                <span>{isEn ? 'Academic' : 'Akademik'}</span>
                <svg className="dropdown-icon" viewBox="0 0 10 6">
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className="dropdown-menu" role="menu">
                <li className="dropdown-item" role="none">
                  <Link
                    href={links.publications}
                    className={isActive(links.publications) ? 'active' : ''}
                    role="menuitem"
                  >
                    {isEn ? 'Publications' : 'Yayınlar'}
                  </Link>
                </li>
                <li className="dropdown-item" role="none">
                  <Link
                    href={links.courses}
                    className={isActive(links.courses) ? 'active' : ''}
                    role="menuitem"
                  >
                    {isEn ? 'Course Materials' : 'Ders Materyalleri'}
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link
                href={links.activities}
                className={isActive(links.activities) ? 'active' : ''}
              >
                {isEn ? 'Activities' : 'Faaliyetler'}
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href={links.articles}
                className={isActive(links.articles) ? 'active' : ''}
              >
                {isEn ? 'Articles' : 'Yazılar'}
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href={links.contact}
                className={isActive(links.contact) ? 'active' : ''}
              >
                {isEn ? 'Contact' : 'İletişim'}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="nav-tools">
          <div className="lang-switcher" aria-label={isEn ? 'Language Selector' : 'Dil Seçimi'}>
            {!isEn ? (
              <>
                <span className="lang-btn active" title="Türkçe">TR</span>
                <Link href={getOppositePath()} className="lang-btn" title="Switch to English">EN</Link>
              </>
            ) : (
              <>
                <Link href={getOppositePath()} className="lang-btn" title="Türkçe'ye Geç">TR</Link>
                <span className="lang-btn active" title="English">EN</span>
              </>
            )}
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            id="theme-toggle"
            aria-label={isEn ? 'Toggle Theme' : 'Temayı Değiştir'}
            title={theme === 'dark' ? (isEn ? 'Switch to light mode' : 'Aydınlık moda geç') : (isEn ? 'Switch to dark mode' : 'Karanlık moda geç')}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            id="mobile-btn"
            aria-label={isEn ? 'Open Navigation' : 'Menüyü Aç'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {isEn ? 'Menu' : 'Menü'}
          </button>
        </div>
      </div>
    </header>
  );
}
