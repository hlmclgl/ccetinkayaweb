'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface CookieBannerProps {
  lang?: 'tr' | 'en';
}

export function CookieBanner({ lang = 'tr' }: CookieBannerProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isEn = lang === 'en' || pathname?.startsWith('/en');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    try {
      const consent = localStorage.getItem('cc_cookie_consent');
      if (!consent) {
        timer = setTimeout(() => setVisible(true), 400);
      }
    } catch {
      timer = setTimeout(() => setVisible(true), 400);
    }

    const handleConsentSaved = () => setVisible(false);
    window.addEventListener('cc-cookie-consent-saved', handleConsentSaved);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('cc-cookie-consent-saved', handleConsentSaved);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  const saveChoice = (choice: 'all' | 'necessary' | 'dismissed') => {
    try {
      localStorage.setItem('cc_cookie_consent', choice);
    } catch {
      // Ignore storage quota/privacy mode errors
    }
    setVisible(false);
  };

  const openLegalModal = (modalKey: 'privacy' | 'cookies') => {
    window.dispatchEvent(new CustomEvent('cc-open-legal-modal', { detail: modalKey }));
  };

  return (
    <div
      id="cookie-consent-banner"
      className={`cookie-banner${visible ? ' visible' : ''}`}
      aria-hidden={!visible}
      role="region"
      aria-label={isEn ? 'Cookie Preferences' : 'Çerez Tercihleri'}
    >
      <div className="cookie-banner-inner">
        <div className="cookie-banner-header">
          <div className="cookie-banner-title">
            <i className="fas fa-cookie-bite cookie-icon" aria-hidden="true"></i>
            <span>{isEn ? 'Cookie & Privacy Preferences' : 'Çerez ve Gizlilik Tercihleri'}</span>
          </div>
          <button
            type="button"
            className="cookie-close-btn"
            onClick={() => saveChoice('dismissed')}
            aria-label={isEn ? 'Close notice' : 'Bildirimi Kapat'}
          >
            &times;
          </button>
        </div>
        <div className="cookie-banner-body">
          <p>
            {isEn ? (
              <>
                We use essential and functional cookies to ensure the best experience, remember your interface theme
                (light/dark mode), and optimize performance. For more details, please review our{' '}
                <button
                  type="button"
                  className="cookie-policy-btn"
                  onClick={() => openLegalModal('privacy')}
                >
                  Privacy &amp; Cookie Policy
                </button>
                .
              </>
            ) : (
              <>
                Web sitemizde en iyi deneyimi sunabilmek, arayüz temasını (aydınlık/karanlık mod) hatırlamak ve
                performansı optimize etmek amacıyla zorunlu ve işlevsel çerezler kullanılmaktadır. Detaylı bilgi için{' '}
                <button
                  type="button"
                  className="cookie-policy-btn"
                  onClick={() => openLegalModal('privacy')}
                >
                  Gizlilik ve Çerez Politikamızı
                </button>{' '}
                inceleyebilirsiniz.
              </>
            )}
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button
            type="button"
            className="btn btn-primary cookie-btn-accept"
            onClick={() => saveChoice('all')}
          >
            <i className="fas fa-check" aria-hidden="true" style={{ marginRight: '6px' }}></i>
            {isEn ? 'Accept All' : 'Tümünü Kabul Et'}
          </button>
          <button
            type="button"
            className="btn btn-secondary cookie-btn-necessary"
            onClick={() => saveChoice('necessary')}
          >
            {isEn ? 'Necessary Only' : 'Yalnızca Zorunlular'}
          </button>
          <button
            type="button"
            className="cookie-btn-settings"
            onClick={() => openLegalModal('cookies')}
          >
            <i className="fas fa-sliders-h" aria-hidden="true"></i>{' '}
            {isEn ? 'Manage Preferences' : 'Tercihleri Yönet'}
          </button>
        </div>
      </div>
    </div>
  );
}
