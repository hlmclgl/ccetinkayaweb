import React from 'react';
import { Quote } from 'lucide-react';

export default function QuoteStrip() {
  return (
    <section className="bg-navy-900 text-white py-14 border-y border-navy-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-amber-500/5 pointer-events-none blur-3xl" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Quote className="w-10 h-10 text-amber-500/60 mx-auto mb-4 rotate-180" />
        <blockquote className="font-serif italic text-xl sm:text-2xl text-slate-100 leading-relaxed font-normal">
          &ldquo;Üniversiteler; teorik bilginin üretildiği izole merkezler değil, sanayinin sahadaki somut
          problemlerini matematiksel kesinlikle çözen ve katma değerli üretime dönüştüren entelektüel köprülerdir.&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="h-0.5 w-8 bg-amber-500/50" />
          <span className="text-sm font-sans font-semibold text-amber-400 tracking-wider uppercase">
            Prof. Dr. Cihan Çetinkaya &bull; Akademik Misyon
          </span>
          <div className="h-0.5 w-8 bg-amber-500/50" />
        </div>
      </div>
    </section>
  );
}

