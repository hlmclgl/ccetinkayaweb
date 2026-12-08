'use client';

import React, { useEffect, useRef, useState } from 'react';

interface MetricItemConfig {
  icon: string;
  label: string;
  target?: number;
  suffix?: string;
  staticText?: string;
}

const TR_METRICS: MetricItemConfig[] = [
  {
    icon: 'fas fa-handshake',
    target: 25,
    suffix: '+',
    label: 'Sanayi & Kurumsal Danışmanlık',
  },
  {
    icon: 'fas fa-book-open',
    target: 100,
    suffix: '+',
    label: 'Uluslararası & Ulusal Yayın',
  },
  {
    icon: 'fas fa-graduation-cap',
    target: 12,
    suffix: '+',
    label: 'Yıllık Akademik Birikim',
  },
  {
    icon: 'fas fa-award',
    staticText: 'TBD',
    label: 'Ulusal Bilişim İkincilik Ödülü',
  },
];

const EN_METRICS: MetricItemConfig[] = [
  {
    icon: 'fas fa-handshake',
    target: 25,
    suffix: '+',
    label: 'Industrial & Corporate Projects',
  },
  {
    icon: 'fas fa-book-open',
    target: 100,
    suffix: '+',
    label: 'International & National Publications',
  },
  {
    icon: 'fas fa-graduation-cap',
    target: 12,
    suffix: '+',
    label: 'Years of Academic Tenure',
  },
  {
    icon: 'fas fa-award',
    staticText: 'TBD',
    label: 'National Informatics Excellence Award',
  },
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface AnimatedMetricsStripProps {
  lang?: 'tr' | 'en';
}

export default function AnimatedMetricsStrip({ lang = 'tr' }: AnimatedMetricsStripProps) {
  const items = lang === 'en' ? EN_METRICS : TR_METRICS;
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);

  const [inView, setInView] = useState(false);
  const [displayValues, setDisplayValues] = useState<(number | string)[]>(() =>
    items.map((item) => (item.staticText ? item.staticText : item.target ?? 0))
  );
  const [popped, setPopped] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rafIds: number[] = [];
    const intervalIds: ReturnType<typeof setInterval>[] = [];
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    const runMetricsAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setInView(true);

      items.forEach((item, index) => {
        if (item.staticText) {
          const finalText = item.staticText;
          let frame = 0;
          const totalFrames = 18;

          const intervalId = setInterval(() => {
            frame += 1;
            if (frame < totalFrames) {
              let scrambled = '';
              for (let i = 0; i < finalText.length; i += 1) {
                scrambled += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              }
              setDisplayValues((prev) => {
                const next = [...prev];
                next[index] = scrambled;
                return next;
              });
            } else {
              clearInterval(intervalId);
              setDisplayValues((prev) => {
                const next = [...prev];
                next[index] = finalText;
                return next;
              });
              setPopped((prev) => {
                const next = [...prev];
                next[index] = true;
                return next;
              });
            }
          }, 50);

          intervalIds.push(intervalId);
          return;
        }

        const target = item.target;
        if (typeof target !== 'number' || Number.isNaN(target)) return;

        // Start from 0 and smoothly animate up to target with ease-out expo
        setDisplayValues((prev) => {
          const next = [...prev];
          next[index] = 0;
          return next;
        });

        const duration = 1700;
        const startTime = performance.now();

        const updateCounter = (currentTime: number) => {
          const elapsed = Math.max(0, currentTime - startTime);
          const progress = Math.min(elapsed / duration, 1);
          const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const currentVal = Math.floor(easeProgress * target);

          setDisplayValues((prev) => {
            if (prev[index] === currentVal) return prev;
            const next = [...prev];
            next[index] = currentVal;
            return next;
          });

          if (progress < 1) {
            const id = requestAnimationFrame(updateCounter);
            rafIds.push(id);
          } else {
            setDisplayValues((prev) => {
              const next = [...prev];
              next[index] = target;
              return next;
            });
            setPopped((prev) => {
              const next = [...prev];
              next[index] = true;
              return next;
            });
          }
        };

        const id = requestAnimationFrame(updateCounter);
        rafIds.push(id);
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runMetricsAnimation();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(section);

      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        fallbackTimer = setTimeout(runMetricsAnimation, 250);
      }

      return () => {
        observer.disconnect();
        if (fallbackTimer) clearTimeout(fallbackTimer);
        rafIds.forEach((id) => cancelAnimationFrame(id));
        intervalIds.forEach((id) => clearInterval(id));
      };
    }

    fallbackTimer = setTimeout(runMetricsAnimation, 300);

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      rafIds.forEach((id) => cancelAnimationFrame(id));
      intervalIds.forEach((id) => clearInterval(id));
    };
  }, [items]);

  return (
    <section
      ref={sectionRef}
      className="metrics-strip"
      aria-label={lang === 'en' ? 'Key Performance Indicators' : 'Başarı Göstergeleri'}
    >
      <div className="container metrics-grid">
        {items.map((item, idx) => {
          const isSpecial = Boolean(item.staticText);
          const isPopped = popped[idx];
          return (
            <div key={idx} className={`metric-item${inView ? ' is-in-view' : ''}`}>
              <div className="metric-icon-badge" aria-hidden="true">
                <i className={item.icon}></i>
              </div>
              <div
                className={`metric-number${isSpecial ? ' metric-badge-special' : ''}${isPopped ? ' pop-effect' : ''}`}
                data-target={item.target}
                data-suffix={item.suffix}
                data-text={item.staticText}
              >
                {displayValues[idx]}
                {item.suffix ? <span className="metric-suffix">{item.suffix}</span> : null}
              </div>
              <div className="metric-label">{item.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
