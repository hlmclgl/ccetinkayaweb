'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    org: '',
    topic: '',
    msg: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          organization: formData.org,
          topic: formData.topic,
          message: formData.msg,
        }),
      });

      if (res.ok) {
        setStatus({
          type: 'success',
          message:
            'Talebiniz başarıyla iletildi. En kısa sürede tarafınıza geri dönüş sağlanacaktır. Teşekkür ederiz.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          org: '',
          topic: '',
          msg: '',
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus({
          type: 'error',
          message:
            data.error ||
            'Mesajınız gönderilirken bir hata oluştu. Lütfen doğrudan ccetinkaya@atu.edu.tr adresine iletiniz.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          'Bağlantı hatası oluştu. Lütfen doğrudan ccetinkaya@atu.edu.tr adresine e-posta gönderiniz.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">İletişim &amp; Koordinasyon</span>
          <h1 className="section-title">İletişim &amp; Randevu Talebi</h1>
          <p className="section-desc">
            Kurumsal danışmanlık projeleri, yönetici eğitimleri ve akademik araştırmalar için iletişim bilgileri ve talep
            formu.
          </p>
        </div>

        <div className="contact-layout">
          {/* Bilgi Paneli */}
          <div className="contact-info-panel">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Akademik İletişim Bilgileri</h2>

            <div className="contact-row">
              <div className="contact-row-label">Üniversite &amp; Bölüm</div>
              <div className="contact-row-value">Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Bilişim Teknolojileri Anabilim Dalı Başkanı
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Yönetim Bilişim Sistemleri Bölümü
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">Kampüs Adresi</div>
              <div className="contact-row-value">Balcalı Mah. Güney Kampüs 10 Sokak No:1U</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                01250 Sarıçam / ADANA / TÜRKİYE
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">E-Posta</div>
              <div className="contact-row-value">
                <a
                  href="mailto:ccetinkaya@atu.edu.tr"
                  style={{ color: 'var(--oxford-blue)', textDecoration: 'underline' }}
                >
                  ccetinkaya@atu.edu.tr
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">Öğrenci Ofis Saatleri</div>
              <div className="contact-row-value">Salı: 14:00 - 16:30 &bull; Perşembe: 10:00 - 12:00</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                İktisadi, İdari ve Sosyal Bilimler Fakültesi, Oda 312
              </div>
            </div>

            <div className="contact-row" style={{ marginBottom: 0 }}>
              <div className="contact-row-label">Önemli Hatırlatma</div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '4px' }}>
                Lisansüstü tez görüşmeleri, öğrenci danışmanlık saatleri ve ders materyalleri ile ilgili talepler için
                kurumsal öğrenci e-posta adresiniz üzerinden yazmanız rica olunur.
              </p>
            </div>
          </div>

          {/* Form Paneli */}
          <div className="form-panel">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Görüşme &amp; Bilgi Talep Formu</h2>

            {status && (
              <div
                id="form-status"
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  backgroundColor: status.type === 'success' ? '#ecfdf5' : '#fef2f2',
                  border: `1px solid ${status.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
                  color: status.type === 'success' ? '#065f46' : '#991b1b',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '16px',
                  fontSize: '0.9rem',
                }}
              >
                {status.message}
              </div>
            )}

            <form id="academic-contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="c-name" className="form-label">
                  Adınız Soyadınız *
                </label>
                <input
                  type="text"
                  id="c-name"
                  name="name"
                  className="form-control"
                  required
                  placeholder="Adınız Soyadınız"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label htmlFor="c-email" className="form-label">
                    E-Posta Adresiniz *
                  </label>
                  <input
                    type="email"
                    id="c-email"
                    name="email"
                    className="form-control"
                    required
                    placeholder="ornek@kurum.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="c-phone" className="form-label">
                    Telefon Numarası
                  </label>
                  <input
                    type="tel"
                    id="c-phone"
                    name="phone"
                    className="form-control"
                    placeholder="05XX XXX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-org" className="form-label">
                  Kurum / Firma / Üniversite
                </label>
                <input
                  type="text"
                  id="c-org"
                  name="org"
                  className="form-control"
                  placeholder="Kurumunuzun adı"
                  value={formData.org}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-topic" className="form-label">
                  Görüşme Konusu *
                </label>
                <select
                  id="c-topic"
                  name="topic"
                  className="form-control"
                  required
                  value={formData.topic}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Lütfen bir konu seçiniz
                  </option>
                  <option value="danismanlik">Kurumsal Danışmanlık Projesi</option>
                  <option value="powerbi">Power BI &amp; İş Zekası Eğitimi</option>
                  <option value="tedarik">Tedarik Zinciri &amp; Lojistik Optimizasyonu</option>
                  <option value="yapayzeka">Yöneticiler İçin Yapay Zeka</option>
                  <option value="ddx">TÜBİTAK DDX Dijital Olgunluk Analizi</option>
                  <option value="konferans">Konferans / Seminer Konuşması</option>
                  <option value="akademik">Akademik Araştırma &amp; Ortak Yayın</option>
                  <option value="diger">Diğer</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="c-msg" className="form-label">
                  Mesajınız *
                </label>
                <textarea
                  id="c-msg"
                  name="msg"
                  className="form-control"
                  required
                  placeholder="Talebinizin detaylarını ve zaman planını belirtiniz..."
                  value={formData.msg}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Gönderiliyor...' : 'Talebi Gönder'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
