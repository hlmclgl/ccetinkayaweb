# Prof. Dr. Cihan Çetinkaya - Akademik Web Portalı & Admin Paneli

Bu proje, **Prof. Dr. Cihan Çetinkaya** için özel olarak tasarlanmış statik portföy yapısının **Next.js 14+ (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase** ve **Resend API** altyapısıyla dinamik, sıfır sunucu maliyetli bir web uygulamasına ve yönetim paneline dönüştürülmüş halidir.

---

## 🚀 Mimari & Teknolojik Altyapı

- **Framework**: Next.js 14+ (App Router, Server Components & Route Handlers)
- **Tasarım / UI**: Tailwind CSS (Executive Lacivert & Altın Palet, Lora serif & Inter sans)
- **Veritabanı & Yetkilendirme**: Supabase (PostgreSQL, Row Level Security - RLS, Auth)
- **E-Posta Servisi**: Resend API (`info@cihancetinkaya.org` kurumsal gönderici adresi)
- **Sunucu & Barındırma**: Vercel (Hafızasız / Serverless - Sıfır maliyet politikası)
- **Ders Dosyaları**: Vercel dosya boyutu kotalarını aşmamak ve bant genişliği ücreti ödememek için `google_drive_link` mimarisi kullanılmıştır.

---

## 📁 Proje Klasör Hiyerarşisi

```
next-app/
├── app/
│   ├── layout.tsx                    # Kök Layout (Fontlar, Metadata, Header, Footer, Çerez)
│   ├── page.tsx                      # Ana Sayfa (Server Component - Dinamik Vitrin)
│   ├── not-found.tsx                 # 404 Hata Sayfası
│   ├── yayinlar/page.tsx             # Tüm Akademik Yayınlar (100+, Arama, Filtreleme)
│   ├── dersler/page.tsx              # Aktif Dersler & Google Drive Materyalleri
│   ├── blog/
│   │   ├── page.tsx                  # Düşünce Yazıları / Blog Listesi
│   │   └── [slug]/page.tsx           # Blog Detay Sayfası
│   ├── hakkinda/page.tsx             # Akademik Özgeçmiş & CV İndirme
│   ├── faaliyetler/page.tsx          # Kurumsal Danışmanlık & Eğitim Faaliyetleri
│   ├── iletisim/page.tsx             # Doğrudan İletişim & Randevu Formu
│   ├── api/
│   │   ├── contact/route.ts          # Ziyaretçi mesajlarını Supabase'e kaydeden API
│   │   ├── send-email/route.ts       # Resend API ile e-posta gönderen API
│   │   └── publications/route.ts     # Yayınları listeleyen API
│   └── admin/
│       ├── layout.tsx                # Yönetici Paneli Sidebar & Kabuk Düzeni
│       ├── page.tsx                  # Admin Dashboard (Özet İstatistikler)
│       ├── login/page.tsx            # Supabase Auth Güvenli Giriş Ekranı
│       ├── publications/page.tsx     # Yayın Ekleme / Düzenleme / Silme (CRUD)
│       ├── courses/page.tsx          # Ders & Drive Materyal Yönetimi
│       └── messages/page.tsx         # Gelen Talepler & "Yanıtla" E-Posta Modalı
├── components/
│   ├── header.tsx                    # Navigasyon, Yönetici Butonu & Mobil Menü
│   ├── footer.tsx                    # Akademik Bağlantılar, Künye, Sosyal Ağlar
│   ├── hero.tsx                      # Akademik Tanıtım & Karşılama Bölümü
│   ├── metrics-strip.tsx             # 101+ Yayın, 15+ Yıl, 28+ SCI/Q1 Sayacı
│   ├── quote-strip.tsx               # Akademik Alıntı & Felsefe Şeridi
│   ├── services-grid.tsx             # 6 Kurumsal Danışmanlık Hizmet Kartı
│   ├── partners-marquee.tsx          # Kayan Kurumsal Ortak Logo Şeridi
│   ├── bento-gallery.tsx             # Bento Grid Fotoğraf & Etkinlik Galerisi
│   ├── featured-publications.tsx     # Öne Çıkan Yayınlar Vitrini
│   ├── recent-articles.tsx           # Güncel Blog & Analiz Kartları
│   ├── contact-form.tsx              # Ziyaretçi İletişim & Talep Formu
│   └── cookie-banner.tsx             # KVKK & Çerez Yönetim Bildirimi
├── lib/
│   ├── utils.ts                      # Yardımcı sınıflar (cn, formatDate)
│   └── supabase/
│       ├── client.ts                 # Tarayıcı istemcisi (Browser Client)
│       ├── server.ts                 # Server Component veri çekme fonksiyonları
│       └── middleware.ts             # Admin rotası oturum koruma kalkanı
├── supabase/
│   ├── schema.sql                    # PostgreSQL Tabloları, İndeksler & RLS Kuralları
│   └── seed.sql                      # 101+ Yayın, 11 Ders, 22 Materyal, 4 Makale
├── types/
│   └── database.types.ts             # TypeScript Veritabanı Tip Tanımları
├── public/
│   └── assets/                       # Optimize edilmiş webp görselleri & logolar
├── middleware.ts                     # Next.js Edge Middleware (/admin/* route guard)
└── tailwind.config.ts                # Lacivert & Altın Renk Paleti ve Tipografi
```

---

## 🛠️ Kurulum ve Dağıtım Adımları

### 1. Supabase Kurulumu
1. [supabase.com](https://supabase.com) adresinde ücretsiz bir proje oluşturun.
2. Sol menüden **SQL Editor** sekmesine gidin.
3. `supabase/schema.sql` dosyasının içeriğini yapıştırıp **Run** butonuna basarak tabloları ve RLS politikalarını oluşturun.
4. `supabase/seed.sql` dosyasının içeriğini yapıştırıp **Run** butonuna basarak mevcut 101+ akademik yayını, dersleri ve makaleleri içeri aktarın.
5. **Project Settings > API** bölümünden `Project URL` ve `anon public` anahtarını kopyalayın.

### 2. Resend API Kurulumu
1. [resend.com](https://resend.com) üzerinde ücretsiz bir hesap açın.
2. **API Keys** sekmesinden yeni bir anahtar oluşturun.
3. **Domains** sekmesinden `cihancetinkaya.org` alan adınızı ekleyip DNS doğrulamalarını tamamlayın (Böylece mailler spam kutusuna düşmeden `info@cihancetinkaya.org` adresinden iletilir).

### 3. Çevre Değişkenleri (.env.local)
`next-app` klasöründe `.env.local` dosyasını oluşturun ve aşağıdaki değerleri girin:

```env
NEXT_PUBLIC_SUPABASE_URL=https://projeniz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
RESEND_API_KEY=re_123456789...
RESEND_FROM_EMAIL=info@cihancetinkaya.org
NEXT_PUBLIC_SITE_URL=https://www.cihancetinkaya.org
```

### 4. Vercel Üzerinde Sıfır Maliyetle Yayınlama
1. Projeyi GitHub reponuza push edin:
   ```bash
   git add .
   git commit -m "feat: Next.js 14 + Supabase dönüşümü tamamlandı"
   git push origin main
   ```
2. [vercel.com](https://vercel.com) adresine gidip **Add New Project** seçeneğini seçin.
3. GitHub reponuzu bağlayın, Framework olarak **Next.js** otomatik algılanacaktır.
4. **Environment Variables** bölümüne yukarıdaki değişkenleri ekleyin.
5. **Deploy** butonuna tıklayın. Siteniz saniyeler içinde global CDN üzerinden yayına alınacaktır.

