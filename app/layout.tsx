import type { Metadata } from 'next';
import './globals.css';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { CookieBanner } from '@/components/cookie-banner';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cihancetinkaya.org'),
  title: {
    default: 'Prof. Dr. Cihan Çetinkaya | Endüstri Mühendisliği & Karar Sistemleri',
    template: '%s | Prof. Dr. Cihan Çetinkaya',
  },
  description:
    'Prof. Dr. Cihan Çetinkaya resmi web sitesi. Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi Bilişim Teknolojileri Anabilim Dalı Başkanı. Çok kriterli karar verme (MCDM), iş zekası, tedarik zinciri ve dijital dönüşüm danışmanlığı.',
  keywords: [
    'Cihan Çetinkaya',
    'Prof Dr Cihan Çetinkaya',
    'Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi',
    'endüstri mühendisliği',
    'veri analitiği',
    'çok kriterli karar verme',
    'tedarik zinciri',
    'Power BI',
    'Sanayi 4.0',
  ],
  authors: [{ name: 'Prof. Dr. Cihan Çetinkaya' }],
  icons: {
    icon: '/assets/img/favicon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.cihancetinkaya.org/',
    title: 'Prof. Dr. Cihan Çetinkaya | Akademisyen & Kurumsal Danışman',
    description:
      'Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi Bilişim Teknolojileri Anabilim Dalı Başkanı resmi web portalı.',
    images: ['/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp'],
    locale: 'tr_TR',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-theme="light">
      <head>
        <meta charSet="UTF-8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/vendor/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  );
}
