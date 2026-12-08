import React from 'react';
import Link from 'next/link';
import { ExternalLink, BookOpen, Award, ArrowRight } from 'lucide-react';
import type { Publication } from '@/types/database.types';

interface Props {
  publications: Publication[];
}

export default function FeaturedPublications({ publications }: Props) {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bölüm Başlığı */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-amber-600 tracking-widest uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Hakemli Bilimsel Literatür
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-3">
              Öne Çıkan Akademik Yayınlar
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 font-sans">
              Elsevier, IEEE ve Springer Q1/SCI indeksli en güncel araştırma makaleleri.
            </p>
          </div>

          <Link
            href="/yayinlar"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-amber-600 transition-colors group"
          >
            <span>Tüm Yayınları İncele (101)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Yayın Listesi */}
        <div className="space-y-4">
          {publications.map((pub) => {
            const isMakale = pub.category === 'makale';
            const link = pub.doi ? (pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`) : pub.url;

            return (
              <div
                key={pub.id}
                className="bg-white rounded-xl p-6 border border-slate-200/90 hover:border-amber-300 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start gap-4 flex-1">
                  {/* Yıl Rozeti */}
                  <div className="w-14 h-14 rounded-xl bg-navy-900 text-amber-400 font-serif font-bold text-lg flex items-center justify-center shrink-0 border border-navy-800 shadow-xs">
                    {pub.year}
                  </div>

                  {/* Detaylar */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          isMakale
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {pub.type_tag || (isMakale ? 'Özgün Makale' : 'Bildiri')}
                      </span>

                      {pub.index_pill && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                          <Award className="w-3 h-3 text-amber-600" />
                          {pub.index_pill}
                        </span>
                      )}

                      <span className="text-xs text-slate-500">
                        &bull; {pub.scope}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-amber-700 transition-colors leading-snug">
                      {pub.title}
                    </h3>

                    {pub.journal && (
                      <div className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{pub.journal}</span>
                      </div>
                    )}

                    <div className="text-xs text-slate-500 font-sans">
                      {pub.authors}
                    </div>
                  </div>
                </div>

                {/* Bağlantı Butonu */}
                {link && (
                  <div className="shrink-0 self-end md:self-center">
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-navy-900 bg-slate-100 hover:bg-navy-900 hover:text-white transition-all shadow-xs"
                    >
                      <span>DOI / Makale</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

