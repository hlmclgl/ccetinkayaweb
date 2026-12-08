import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Mail, Award, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white py-20 lg:py-28">
      {/* Arka Plan Deseni */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Sol Kolon: Metin ve Aksiyonlar (7 Kolon) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Kurumsal Rozetler */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <Award className="w-3.5 h-3.5" />
                Bilişim Teknolojileri ABD Başkanı
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/80 border border-slate-700 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                TÜBİTAK DDX Dijital Dönüşüm Mentörü
              </span>
            </div>

            {/* İsim & Başlık */}
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Prof. Dr. Cihan Çetinkaya
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-amber-400/95 mt-2 font-medium">
                Yöneylem Araştırması, Karar Destek Sistemleri ve Tedarik Zinciri Bilişimi
              </p>
            </div>

            {/* Biyo Vurgusu */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-sans">
              Üniversite-sanayi iş birliğinde matematiksel modelleme, Endüstri 4.0 dijital olgunluk analitiği ve
              büyük veri odaklı çok kriterli karar verme (MCDM) metodolojileri ile kurumlara stratejik rekabet gücü kazandırmaktadır.
            </p>

            {/* Aksiyon Butonları */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/yayinlar"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-600/20 group"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademik Yayınları İncele (101)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-navy-800/90 hover:bg-navy-800 border border-navy-700 hover:border-slate-500 text-white font-medium text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>Kurumsal İletişim &amp; Danışmanlık</span>
              </Link>
            </div>

            {/* Akademik İndeks Link Hapları */}
            <div className="pt-4 border-t border-navy-800/80">
              <div className="text-xs font-semibold text-slate-400 mb-2.5 uppercase tracking-wider">
                Doğrulanmış Akademik Kaynaklar:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://orcid.org/0000-0002-5899-8438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium bg-navy-950 border border-navy-800 hover:border-amber-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  ORCID
                </a>
                <a
                  href="https://www.webofscience.com/wos/author/record/53839410"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium bg-navy-950 border border-navy-800 hover:border-amber-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  Web of Science (WoS)
                </a>
                <a
                  href="https://scholar.google.com/citations?user=Y7qG9w4AAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium bg-navy-950 border border-navy-800 hover:border-amber-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  Google Scholar
                </a>
                <a
                  href="https://www.researchgate.net/profile/Cihan-Cetinkaya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium bg-navy-950 border border-navy-800 hover:border-amber-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  ResearchGate
                </a>
                <a
                  href="https://www.linkedin.com/in/cihan-cetinkaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md text-xs font-medium bg-navy-950 border border-navy-800 hover:border-amber-500/50 text-slate-300 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Sağ Kolon: Hoca Fotoğrafı & Portre Kartı (5 Kolon) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative max-w-sm sm:max-w-md w-full">
              {/* Çerçeve Efekti */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-600 via-navy-700 to-amber-500 rounded-2xl blur-xs opacity-70" />

              <div className="relative rounded-2xl overflow-hidden bg-navy-900 border border-navy-700 shadow-2xl">
                <div className="aspect-4/5 relative w-full bg-navy-950">
                  <Image
                    src="/assets/img/prof-dr-cihan-cetinkaya-dijital-donusum-uzmani.webp"
                    alt="Prof. Dr. Cihan Çetinkaya"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Alt Bilgi Şeridi */}
                <div className="p-4 bg-navy-950/90 border-t border-navy-800/80 backdrop-blur-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs text-amber-400 font-semibold tracking-wide uppercase">
                      Akademik Birim
                    </div>
                    <div className="text-sm font-serif font-bold text-white">
                      Adana Alparslan Türkeş BTÜ
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-sans">
                      İşletme Fakültesi
                    </div>
                    <div className="text-xs font-semibold text-emerald-400">
                      YBS Bölümü
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

