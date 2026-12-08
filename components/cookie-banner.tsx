'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface CookieBannerProps {
  lang?: 'tr' | 'en';
}

export function CookieBanner({ lang = 'tr' }: CookieBannerProps) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  const isEn = lang === 'en' || pathname?.startsWith('/en');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cc_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cc_cookie_consent', 'all');
    setVisible(false);
  };

  const handleNecessaryOnly = () => {
    localStorage.setItem('cc_cookie_consent', 'necessary');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div id="cookie-consent-banner" className="cookie-banner" role="region" aria-label="Çerez Tercihleri">
      <div className="cookie-banner-inner">
        <div className="cookie-banner-header">
          <div className="cookie-banner-title">
            <i className="fas fa-cookie-bite cookie-icon" aria-hidden="true"></i>
            <span>{isEn ? 'Cookie & Privacy Preferences' : 'Çerez ve Gizlilik Tercihleri'}</span>
          </div>
          <button
            type="button"
            className="cookie-close-btn"
            onClick={() => setVisible(false)}
            aria-label="Kapat"
          >
            &times;
          </button>
        </div>
        <div className="cookie-banner-body">
          <p>
            {isEn
              ? 'We use minimal essential and functional cookies to ensure site security, remember your visual theme (light/dark mode), and optimize browsing speed.'
              : 'Web sitemizde en iyi deneyimi sunabilmek, arayüz temasını (aydınlık/karanlık mod) hatırlamak ve performansı optimize etmek amacıyla teknik çerezler kullanılmaktadır.'}
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button
            type="button"
            className="btn btn-primary cookie-btn-accept"
            onClick={handleAcceptAll}
          >
            <i className="fas fa-check" style={{ marginRight: '6px' }}></i>
            {isEn ? 'Accept All' : 'Tümünü Kabul Et'}
          </button>
          <button
            type="button"
            className="btn btn-secondary cookie-btn-necessary"
            onClick={handleNecessaryOnly}
          >
            {isEn ? 'Necessary Only' : 'Yalnızca Zorunlular'}
          </button>
        </div>
      </div>
    </div>
  );
}
