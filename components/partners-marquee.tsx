import Image from 'next/image';

const PARTNERS = [
  { name: 'Türkiye Bilişim Derneği (TBD)', logo: '/assets/img/TBD_Logo_256x256.webp', alt: 'TBD Logo' },
  { name: 'TEMSA Ulaşım Çözümleri', logo: '/assets/img/temsa-logo.webp', alt: 'TEMSA Logo' },
  { name: 'Morven Giyim & Tekstil', logo: '/assets/img/morven-logo-black.webp', alt: 'Morven Logo' },
  { name: 'Şölen Çikolata', logo: '/assets/img/solen-logo.webp', alt: 'Şölen Logo' },
  { name: 'Altek Endüstriyel', logo: '/assets/img/altek-logo.webp', alt: 'Altek Logo' },
  { name: 'SEYTİM Teknoloji & İnovasyon', logo: '/assets/img/seytim-logo-transparent.webp', alt: 'SEYTİM Logo' },
];

export function PartnersMarquee() {
  return (
    <section className="py-14 bg-white border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1">
          İş Birliği &amp; Kurumsal Çözüm Ortakları
        </span>
        <h3 className="text-sm sm:text-base font-medium text-slate-600">
          Sanayi kuruluşları, kamu kurumları ve teknoloji merkezleriyle gerçekleştirilen projeler
        </h3>
      </div>

      {/* Marquee Track */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex w-max gap-8 sm:gap-12 animate-marquee items-center py-2">
          {/* First loop */}
          {PARTNERS.map((partner, idx) => (
            <div
              key={`p1-${idx}`}
              className="flex items-center justify-center h-16 w-36 sm:w-44 px-4 py-2 bg-slate-50/80 rounded-xl border border-slate-200/60 shadow-xs hover:border-slate-300 transition-colors shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-opacity"
              title={partner.name}
            >
              <div className="relative h-10 w-full">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                  sizes="160px"
                />
              </div>
            </div>
          ))}

          {/* Duplicated loop for smooth infinite marquee */}
          {PARTNERS.map((partner, idx) => (
            <div
              key={`p2-${idx}`}
              className="flex items-center justify-center h-16 w-36 sm:w-44 px-4 py-2 bg-slate-50/80 rounded-xl border border-slate-200/60 shadow-xs hover:border-slate-300 transition-colors shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-opacity"
              aria-hidden="true"
              title={partner.name}
            >
              <div className="relative h-10 w-full">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                  sizes="160px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

