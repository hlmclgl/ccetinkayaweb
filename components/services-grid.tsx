import React from 'react';
import Link from 'next/link';
import { BarChart3, Bot, Network, Gauge, Factory, Users2, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    icon: BarChart3,
    title: 'Veri Analitiği ve İş Zekası',
    badge: 'Power BI & Python',
    desc: 'Kurumların sahadan akan büyük verisini interaktif Power BI gösterge panelleri ve kestirimci analitik modelleriyle karar destek aracına dönüştürme.',
  },
  {
    icon: Bot,
    title: 'Yöneticiler İçin Yapay Zeka',
    badge: 'Executive AI',
    desc: 'Üretken yapay zeka (GenAI), büyük dil modelleri (LLM) ve otonom karar destek ajanlarının kurumsal iş akışlarına entegrasyonu ve stratejik yönetimi.',
  },
  {
    icon: Network,
    title: 'Tedarik Zinciri Optimizasyonu',
    badge: 'MCDM & Modelleme',
    desc: 'Tedarikçi seçiminden çok aşamalı depo yeri tespitine, rota optimizasyonundan yeşil lojistik kurgularına kadar matematiksel optimizasyon çözümleri.',
  },
  {
    icon: Gauge,
    title: 'Dijital Olgunluk Analizi',
    badge: 'TÜBİTAK DDX',
    desc: 'Üretim ve hizmet süreçlerinin mevcut teknolojik yetkinliklerini ulusal DDX standartlarıyla ölçme, boşluk analizi ve fazlandırılmış yatırım yol haritası.',
  },
  {
    icon: Factory,
    title: 'Sanayi 4.0 Entegrasyonu',
    badge: 'Akıllı Fabrikalar',
    desc: 'Montaj hatlarında insan-makine etkileşimi, dinamik hat dengeleme, ERP/MES veri uyumu ve akıllı üretim süreçlerinin simülasyonu.',
  },
  {
    icon: Users2,
    title: 'Kurumsal Eğitim ve Mentörlük',
    badge: 'Masterclass',
    desc: 'Yönetim kurulları, AR-GE liderleri ve mühendislik kadrolarına yönelik analitik düşünme, veri odaklı liderlik ve uygulamalı vaka analiz programları.',
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Uzmanlık Alanları &amp; Hizmetler
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-4 mb-4">
            Kurumsal Danışmanlık ve Yönetici Eğitimleri
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Akademik literatürün metodolojik titizliği ile sanayinin saha gerçeklerini birleştiren
            yüksek katma değerli danışmanlık ve analitik mühendislik programları.
          </p>
        </div>

        {/* 6 Kartlık Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 border border-slate-200/80 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-xl bg-navy-900 text-amber-400 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-slate-950 transition-colors shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-sans border border-slate-200">
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-navy-900 mb-3 group-hover:text-amber-700 transition-colors">
                    {s.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed font-sans">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <Link
                    href="/iletisim"
                    className="inline-flex items-center gap-2 text-xs font-bold text-navy-900 group-hover:text-amber-600 transition-colors"
                  >
                    <span>Detaylı Bilgi &amp; Teklif Talebi</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

