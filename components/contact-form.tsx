'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Phone, MapPin, Building2 } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    institution: '',
    topic: 'danismanlik',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Mesajınız iletilirken bir hata oluştu.');
      }

      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        institution: '',
        topic: 'danismanlik',
        message: '',
      });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Bağlantı hatası oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="iletisim" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-navy-50 text-navy-800 border border-navy-200/60 mb-3">
                <Mail className="w-3.5 h-3.5" />
                <span>İletişim &amp; Görüşme Talebi</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                Akademik &amp; Kurumsal İş Birliği
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Sanayi danışmanlığı, yönetici eğitimleri, lisansüstü tez çalışmaları veya akademik araştırmalar için formu doldurarak doğrudan iletişime geçebilirsiniz.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-600 tracking-wider">Kurumsal Ofis</h4>
                  <p className="text-sm font-medium text-navy-900 mt-0.5">
                    Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi
                  </p>
                  <p className="text-xs text-slate-600">İşletme Fakültesi, Yönetim Bilişim Sistemleri Bölümü</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-600 tracking-wider">Yerleşke Adresi</h4>
                  <p className="text-sm text-slate-700 mt-0.5">
                    Balcalı Mah. Güney Kampüs Bulvarı No:13/1 01250 Sarıçam / ADANA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-600 tracking-wider">E-Posta İletişim</h4>
                  <a
                    href="mailto:info@cihancetinkaya.org"
                    className="text-sm font-semibold text-navy-900 hover:text-gold transition-colors block mt-0.5"
                  >
                    info@cihancetinkaya.org
                  </a>
                  <a
                    href="mailto:ccetinkaya@atu.edu.tr"
                    className="text-xs text-slate-600 hover:underline block"
                  >
                    ccetinkaya@atu.edu.tr
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 leading-relaxed">
              <span className="font-semibold">Gizlilik &amp; KVKK Bildirimi:</span> İletişim formu aracılığıyla ilettiğiniz bilgiler 6698 sayılı KVKK kapsamında yalnızca talep ettiğiniz konuyu değerlendirmek ve sizinle iletişime geçmek amacıyla işlenir.
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-navy-900 mb-1">
              Görüşme &amp; Bilgi Talep Formu
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              * ile işaretli alanların doldurulması zorunludur.
            </p>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">Mesajınız başarıyla iletildi.</p>
                  <p className="mt-1 text-emerald-800">
                    Görüşme talebiniz tarafımıza ulaşmıştır. En kısa sürede belirttiğiniz e-posta veya telefon üzerinden dönüş yapılacaktır.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-900">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">Mesaj iletilemedi.</p>
                  <p className="mt-1 text-red-800">{errorMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Adınız Soyadınız *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Prof. Dr. / Sayın Ad Soyad"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    E-Posta Adresiniz *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ornek@kurum.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Telefon Numarası
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="institution" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Kurum / Şirket / Üniversite
                  </label>
                  <input
                    type="text"
                    id="institution"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Kurum adı"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="topic" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Talep Konusu *
                </label>
                <select
                  id="topic"
                  required
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all"
                >
                  <option value="danismanlik">Kurumsal Danışmanlık &amp; Dijital Dönüşüm</option>
                  <option value="powerbi">Power BI &amp; Karar Destek Sistemleri Eğitimi</option>
                  <option value="tedarik">Tedarik Zinciri Optimizasyonu</option>
                  <option value="yapayzeka">Yöneticiler İçin Yapay Zeka Programı</option>
                  <option value="akademik">Akademik İş Birliği / Ortak Makale &amp; Proje</option>
                  <option value="diger">Diğer / Özel Görüşme Talebi</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mesajınız &amp; Detaylar *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Projeniz, eğitim ihtiyacınız veya görüşme konusunun detaylarını belirtiniz..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-navy-900 hover:bg-navy-800 text-white shadow-xs hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>İletiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-gold" />
                    <span>Görüşme Talebini Gönder</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

