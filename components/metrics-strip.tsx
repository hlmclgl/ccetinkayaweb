import React from 'react';
import { BookOpen, Award, Clock, Briefcase } from 'lucide-react';

const METRICS = [
  {
    icon: BookOpen,
    value: '101+',
    label: 'Akademik Yayın',
    sub: '49 Makale & 52 Bildiri',
  },
  {
    icon: Award,
    value: '28+',
    label: 'SCI / Scopus / Q1',
    sub: 'Uluslararası Hakemli Literatür',
  },
  {
    icon: Clock,
    value: '15+',
    label: 'Yıllık Deneyim',
    sub: 'Yöneylem & Karar Analitiği',
  },
  {
    icon: Briefcase,
    value: '50+',
    label: 'Sektörel Proje',
    sub: 'TÜBİTAK DDX & Endüstriyel AR-GE',
  },
];

export default function MetricsStrip() {
  return (
    <section className="bg-white border-b border-slate-200 py-10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {METRICS.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 hover:shadow-xs transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-navy-900/5 group-hover:bg-amber-500/10 text-navy-900 group-hover:text-amber-600 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-700">
                    {m.label}
                  </div>
                  <div className="text-xs text-slate-500 font-sans hidden sm:block">
                    {m.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

