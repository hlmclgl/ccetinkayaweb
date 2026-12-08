'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ZoomIn, X, Award, ExternalLink } from 'lucide-react';

interface BentoItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  description: string;
  spanClass: string; // Tailwind grid span
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'bento-1',
    title: 'TÜBİTAK DDX Dijital Dönüşüm Saha Değerlendirmeleri',
    category: 'Sanayi Danışmanlığı',
    date: 'Ocak 2026',
    image: '/assets/img/34dd99_e1823eb29e6440e59990b7952ad7e682_mv2.webp',
    description: 'Üretim tesislerinde dijital olgunluk seviyesinin yerinde tespiti ve yol haritası kurgulanması.',
    spanClass: 'md:col-span-2 md:row-span-2', // Büyük Öne Çıkan Kart
  },
  {
    id: 'bento-2',
    title: 'TEKNOFEST Teknoloji Yarışmaları & Jüri Heyeti',
    category: 'Genç Girişimcilik',
    date: '2025',
    image: '/assets/img/34dd99_896bf0f0580949dc97782ee2d80dff0c_mv2.webp',
    description: 'Yapay zeka ve akıllı ulaşım kategorilerinde üniversite takımlarının değerlendirilmesi.',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bento-3',
    title: 'Morven Kurumsal Dijitalleşme & ERP Lansmanı',
    category: 'Kurumsal Proje',
    date: '2025',
    image: '/assets/img/34dd99_7182276527ba447bb411bc433ceba178_mv2.webp',
    description: 'Tekstil ve perakende sektöründe tedarik zinciri entegrasyonu.',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bento-4',
    title: 'Uluslararası Yöneylem Araştırması Konferansı',
    category: 'Akademik Tebliğ',
    date: '2025',
    image: '/assets/img/34dd99_6f8369befed8417189e0e4f68a216a28_mv2.webp',
    description: 'Çok kriterli karar verme (MCDM) üzerine Q1 araştırma bildirisi sunumu.',
    spanClass: 'md:col-span-1 md:row-span-2', // Dikey Uzun Kart
  },
  {
    id: 'bento-5',
    title: 'ATÜ Bilişim Teknolojileri Lisansüstü Çalıştayı',
    category: 'Akademik Etkinlik',
    date: 'Aralık 2025',
    image: '/assets/img/34dd99_3855a332ad9c4c71a19afe013a8b4504_mv2.webp',
    description: 'Yüksek lisans ve doktora öğrencilerinin tez projeleri koordinasyonu.',
    spanClass: 'md:col-span-2 md:row-span-1', // Yatay Geniş Kart
  },
  {
    id: 'bento-6',
    title: 'Akıllı Depo ve Lojistik Yönetimi Semineri',
    category: 'Yönetici Eğitimi',
    date: 'Kasım 2025',
    image: '/assets/img/34dd99_688ce71fd5874c50b2720f570a16d220_mv2.webp',
    description: 'Otomotiv ve lojistik sektör yöneticilerine yönelik optimizasyon oturumu.',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];

export default function BentoGallery() {
  const [selectedItem, setSelectedItem] = useState<BentoItem | null>(null);

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-amber-600 tracking-widest uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Görsel Kronoloji &amp; Faaliyetler
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-3">
              Bento Galeri: Saha ve Akademik Çalışmalar
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Sanayi saha ziyaretleri, TÜBİTAK projeleri, jüri üyelikleri ve uluslararası akademik sempozyumlardan görsel kareler.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[220px]">
          {BENTO_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 ${item.spanClass}`}
            >
              {/* Görsel */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Büyüteç Butonu */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Kategori Rozeti */}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-amber-500/90 text-slate-950 backdrop-blur-xs font-sans shadow-xs">
                  {item.category}
                </span>
              </div>

              {/* Metin İçeriği */}
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <div className="text-[11px] font-sans text-amber-300 mb-1 font-medium">
                  {item.date}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold leading-snug line-clamp-2 text-white group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1 font-sans opacity-90 hidden sm:block">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-80 sm:h-96 w-full bg-slate-900">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="p-6 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  {selectedItem.category}
                </span>
                <span className="text-xs text-slate-500">&bull; {selectedItem.date}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">
                {selectedItem.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

