-- ==============================================================
-- Prof. Dr. Cihan Çetinkaya Web Portalı - Başlangıç Verileri (Seed)
-- ==============================================================

-- 1. DERSLER VE MATERYALLER

INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Management Information Systems',
  'Management Information Systems',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_management-information-systems_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_management-information-systems_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'test', 'test', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_management-information-systems_mwbt9ak1_unu/view', false
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Introduction to Information Systems',
  'Introduction to Information Systems',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_introduction-to-information-systems_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_introduction-to-information-systems_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'IT Project Management',
  'IT Project Management',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_it-project-management_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_it-project-management_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Technology Management',
  'Technology Management',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_technology-management_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_technology-management_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'New Product Development',
  'New Product Development',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_new-product-development_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_new-product-development_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Logistics',
  'Logistics',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Introduction To Industrial Engineering',
  'Introduction To Industrial Engineering',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_introduction-to-industrial-engineering_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_introduction-to-industrial-engineering_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Logistics and Supply Chain Management',
  'Logistics and Supply Chain Management',
  'yuksek-lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics-and-supply-chain-management_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics-and-supply-chain-management_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Yöneylem Araştırması',
  'Yöneylem Araştırması',
  'yuksek-lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_y-neylem-ara-t-rmas_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_y-neylem-ara-t-rmas_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'İleri Pazarlama Teknikleri',
  'İleri Pazarlama Teknikleri',
  'yuksek-lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_i-leri-pazarlama-teknikleri_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_i-leri-pazarlama-teknikleri_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'Logistics and Supply Chain Management',
  'Logistics and Supply Chain Management',
  'doktora',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics-and-supply-chain-management_1/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.course_materials (course_id, title, title_en, file_type, google_drive_link, is_locked)
SELECT id, 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)', 'pdf', 'https://drive.google.com/file/d/cihancetinkaya-mat_logistics-and-supply-chain-management_2/view', true
FROM public.courses WHERE code = NULL;


INSERT INTO public.courses (id, code, title, title_en, level, department, semester, is_active)
VALUES (
  gen_random_uuid(),
  NULL,
  'test',
  'test',
  'lisans',
  'Yönetim Bilişim Sistemleri (YBS)',
  'Güz',
  true
) ON CONFLICT (code) DO NOTHING;


-- 2. DÜŞÜNCE YAZILARI & BLOG

INSERT INTO public.articles (slug, slug_en, title, title_en, category, category_en, excerpt, excerpt_en, content_html, content_html_en, image_url, read_time, read_time_en, publish_date, status, is_featured, views)
VALUES (
  'egitimde-etkili-blogging-stratejileri',
  'effective-blogging-strategies-in-higher-education',
  'Eğitimde Etkili Blogging Stratejileri',
  'Effective Blogging Strategies in Higher Education',
  'Dijital Eğitim',
  'Digital Education',
  'Geleneksel amfi derslerinin dijital içerik kanallarıyla desteklenmesi, öğrencilerin ders dışındaki eleştirel düşünme ve bağımsız araştırma motivasyonunu ciddi şekilde yükseltmektedir.',
  'Supplementing traditional lecture halls with digital content channels substantially boosts students'' critical thinking and self-directed academic research motivation outside the classroom.',
  '<p class="article-lead">
  Blog yazmak, eğitim alanında etkili bir pedagojik ve iletişim aracı haline gelmiştir. Öğrenciler, öğretmenler ve eğitimciler için bilgi paylaşımını kolaylaştıran bu mecralar, aynı zamanda öğrenme süreçlerini çok yönlü destekler. Ancak etkili bir blog inşa etmek ve sürdürülebilir kılmak için belirli stratejilerin uygulanması gerekmektedir.
</p>

<h2>Hedef Kitlenizi Doğru Tanıyın</h2>
<p>
  Etkili bir akademik blog yazmanın ilk adımı, kime hitap ettiğinizi netleştirmektir. Eğitim ekosistemindeki farklı paydaşların ihtiyaç ve beklentileri birbirinden farklıdır:
</p>

<ul class="article-list">
  <li><strong>Öğrenciler:</strong> Genç bireyler, eğlenceli, dinamik ve somut örnek olaylarla zenginleştirilmiş içeriklere yönelir. Onlara yönelik yazarken dilin anlaşılır, motive edici ve doğrudan amaca yönelik olması şarttır.</li>
  <li><strong>Öğretmenler & Araştırmacılar:</strong> Eğitimciler, profesyonel gelişim, sınıf içi öğretim yöntemleri ve yeni araştırma teknolojileri hakkında derinlikli bilgi arayışındadır.</li>
  <li><strong>Veliler:</strong> Çocuklarının eğitim süreçleri, dijitalleşen sınav sistemleri ve kariyer basamakları hakkında rehberlik beklerler.</li>
  <li><strong>Eğitim Yöneticileri:</strong> Eğitim politikaları, kurumsal kalite güvencesi ve üniversite-sanayi istihdam çıktıları üzerine analitik ve veri odaklı raporlamaları takip ederler.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "Geleneksel amfi ortamında sınırlı kalan ders süresi, blog yazılarına taşındığında zamandan ve mekândan bağımsız, sürekli bir öğrenme atölyesine dönüşmektedir."
  </blockquote>
</div>

<h2>Stratejik İçerik Planlaması</h2>
<p>
  Etkili bir blog yazmak için disiplinli bir içerik takvimi şarttır. Planlama aşamasında aşağıdaki adımlar izlenmelidir:
</p>

<ul class="article-list">
  <li><strong>Konu Seçimi:</strong> Eğitimle ilgili güncel ve ilgi çekici konular belirleyin. Örneğin; uzaktan eğitimde etkileşim, yapay zeka destekli ders araçları veya proje tabanlı öğrenme modelleri.</li>
  <li><strong>Anahtar Kelimeler & SEO:</strong> Arama motoru optimizasyonu (SEO) kurallarına dikkat ederek öğrencilerin ve araştırmacıların internet aramalarında yazıya kolayca ulaşmasını sağlayın.</li>
  <li><strong>Yazı Mimarisi:</strong> Giriş, analitik gelişme ve sonuç (öneriler/aksiyonlar) bölümlerini net kurgulayın.</li>
</ul>

<h2>Okuyucu Katılımını ve Etkileşimi Artırma</h2>
<p>
  Okuyucuların blogunuza olan bağlılığını artırmak için çift taraflı etkileşim kanalları kurulmalıdır:
</p>

<ul class="article-list">
  <li><strong>Soru & Cevap:</strong> Yazıların sonunda okuyuculara açık uçlu sorular yönelterek kendi amfi veya saha tecrübelerini yorumlarda paylaşmalarını teşvik edin.</li>
  <li><strong>Sosyal Medya Entegrasyonu:</strong> Blog yazılarınızı LinkedIn, X ve akademik mecralarda tartışmaya açarak daha geniş bir entelektüel çevreye yayın.</li>
  <li><strong>Görsel ve Veri Zenginliği:</strong> Düz metinleri infografikler, akış şemaları ve tablo modelleriyle destekleyerek kavrayışı güçlendirin.</li>
</ul>

<div class="article-highlight-box">
  <div class="highlight-title"><i class="fas fa-lightbulb"></i> Özet Öneri</div>
  <p>Düzenli bir yayın takvimi oluşturmak, okuyucunun sizi sadakatle takip etmesini sağlar. Haftada bir veya ayda iki düzenli ve derinlikli yazı, düzensiz onlarca yazıdan çok daha değerlidir.</p>
</div>',
  '<p class="article-lead">
  Academic blogging has evolved into an exceptionally potent pedagogical and communication vehicle in higher education. Facilitating knowledge dissemination for students, educators, and industry professionals, academic blogs enrich the holistic learning process. However, building and sustaining an impactful blog demands deliberate strategic architecture.
</p>

<h2>Know Your Audience Precisely</h2>
<p>
  The cornerstone of impactful academic communication is defining whom you address. Different stakeholders within the higher education ecosystem bring distinct expectations:
</p>

<ul class="article-list">
  <li><strong>Undergraduate & Graduate Students:</strong> Young scholars engage best with dynamic, concrete case studies grounded in real-world engineering or management contexts. Tone must remain accessible, motivating, and sharply focused.</li>
  <li><strong>Faculty & Researchers:</strong> Academic peers seek methodological depth, pedagogical innovations, classroom practices, and emerging technological frameworks.</li>
  <li><strong>Industry Executives & Recruiters:</strong> Corporate leaders prioritize actionable data analytics, organizational quality assurance, and graduate workforce competencies.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "The physical boundaries and time constraints of lecture halls expand into an open, continuous learning laboratory when transposed onto a digital thought platform."
  </blockquote>
</div>

<h2>Strategic Content Roadmapping</h2>
<p>
  A disciplined publication cadence is crucial. When architecting your editorial calendar, consider the following phases:
</p>

<ul class="article-list">
  <li><strong>Topic Selection:</strong> Target high-impact, current domains: blended learning interactivity, AI-powered educational tools, or multi-criteria decision modeling in capstone projects.</li>
  <li><strong>Search Visibility & Structure:</strong> Adhere to search engine optimization best practices to ensure researchers and students discover your insights during literature reviews.</li>
  <li><strong>Analytical Framing:</strong> Structure posts with a compelling thesis, rigorous analytical body, and clear, practical takeaway recommendations.</li>
</ul>

<div class="article-highlight-box">
  <div class="highlight-title"><i class="fas fa-lightbulb"></i> Core Recommendation</div>
  <p>Maintaining a predictable, consistent publication rhythm establishes reader trust. One or two deeply researched, high-quality articles per month create far greater lasting impact than numerous superficial notes.</p>
</div>',
  '/assets/img/note-taking-reading.webp',
  '4 dk okuma',
  '4 min read',
  '2026-02-02'::DATE,
  'published',
  true,
  412
) ON CONFLICT (slug) DO NOTHING;


INSERT INTO public.articles (slug, slug_en, title, title_en, category, category_en, excerpt, excerpt_en, content_html, content_html_en, image_url, read_time, read_time_en, publish_date, status, is_featured, views)
VALUES (
  'online-egitimde-blog-yazmanin-faydalari',
  'benefits-of-academic-blogging-in-online-education',
  'Online Eğitimde Blog Yazmanın Faydaları',
  'Benefits of Academic Blogging in Online Education',
  'Öğrenme Analitiği',
  'Learning Analytics',
  'Uzaktan eğitim süreçlerinde öğrenci katılımının sürdürülmesi kritik bir zorluktur. Blog tabanlı vaka analizleri, öğrenciyi tek yönlü bilgi alıcısı olmaktan çıkarıp aktif fikir üreten araştırmacıya dönüştürür.',
  'Maintaining student engagement in remote learning environments is a critical pedagogical challenge. Blog-based case analysis transforms students from passive listeners into active knowledge creators.',
  '<p class="article-lead">
  Online eğitim, günümüzde yükseköğretim ve kurumsal akademilerin merkezine yerleşmiş durumdadır. Eğitimciler ve öğrenciler için sayısız fırsat sunan bu ortamda en büyük pedagojik zorluk, ekran başındaki bireyin pasif bir dinleyici olmaktan çıkarılıp etkin bir içerik üreticisine dönüştürülmesidir.
</p>

<h2>Bilgi Paylaşımının Kolaylığı ve Açık Kaynak Kültürü</h2>
<p>
  Blog yazmak, akademik bilginin demokratikleşmesini ve açık kaynak kültürüyle hızla yayılmasını sağlar:
</p>

<ul class="article-list">
  <li><strong>Eğitim Materyalleri:</strong> Eğitimciler, amfide kullandıkları vaka çalışmalarını, kod betiklerini ve formülasyonları bloglarında paylaşarak ders dışı başvuru kütüphanesi oluşturabilirler.</li>
  <li><strong>Saha Deneyimleri:</strong> Endüstriyel danışmanlık veya laboratuvar araştırmalarında karşılaşılan gerçek problemlerin çözümleri, meslektaşlara ve genç mühendislere rehberlik eder.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "Öğrenciyi sadece sınavdan sınava not tutan değil, öğrendiği konuyu kendi kelimeleriyle kamuya açık bir blogda savunan birey haline getirmek, yükseköğretimin en kalıcı kazanımıdır."
  </blockquote>
</div>

<h2>Öğrenme Sürecini Destekleme ve Bilişsel Beceriler</h2>
<p>
  Blog yazarlığı, öğrencinin bilgiyi içselleştirme hızını katbekat yükseltir:
</p>

<ul class="article-list">
  <li><strong>Düşünceyi Yapılandırma:</strong> Karmaşık bir konuyu başkasına anlatacak şekilde yazıya dökmek, öğrencinin kendi anlama boşluklarını fark etmesini sağlar (Feynman Tekniği).</li>
  <li><strong>Araştırma ve Doğrulama:</strong> Kamuya açık bir platformda yazmanın getirdiği sorumluluk, öğrencilere kaynakça tarama, akademik doğrulama ve etik alıntı alışkanlığı kazandırır.</li>
</ul>

<h2>Topluluk Oluşturma ve Karşılıklı Geribildirim</h2>
<p>
  Uzaktan eğitimin getirdiği yalnızlaşma hissi, blog etrafında kurulan akademik tartışma topluluklarıyla giderilebilir:
</p>

<ul class="article-list">
  <li><strong>Akran Değerlendirmesi:</strong> Öğrenciler birbirlerinin blog yazılarını okuyup yapıcı eleştirilerde bulunarak çok yönlü bakış açısı kazanırlar.</li>
  <li><strong>Disiplinlerarası Ortak Projeler:</strong> Mühendislik, yönetim bilişimi ve veri bilimi gibi farklı bölümlerden gelen öğrenciler, blog yorumlarında kesişerek ortak AR-GE ekipleri kurabilirler.</li>
  <li><strong>Kişisel Portfolyo:</strong> Üniversiteden mezun olan bir adayın sektör mülakatlarında gösterebileceği en güçlü kanıt, öğrencilik boyunca ürettiği teknik düşünce yazılarıdır.</li>
</ul>',
  '<p class="article-lead">
  Online learning has cemented its place at the very core of higher education and corporate academies. While offering unprecedented flexibility, remote modalities face a persistent challenge: transitioning students from passive screen spectators into active, self-directed knowledge architects.
</p>

<h2>Democratizing Knowledge Through Open-Access Culture</h2>
<p>
  Academic blogging accelerates the democratization of scientific insights through open-source principles:
</p>

<ul class="article-list">
  <li><strong>Open Course Resources:</strong> Faculty can publish real industrial cases, formulation scripts, and algorithmic walkthroughs as persistent external reference libraries.</li>
  <li><strong>Ground-Truth Field Insights:</strong> Documenting live challenges encountered during industrial consulting provides invaluable guidance to aspiring engineering leaders.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "Transforming students from passive exam memorizers into scholars capable of articulating and defending hypotheses in a public forum is the pinnacle of university education."
  </blockquote>
</div>

<h2>Cultivating Rigorous Cognitive Competencies</h2>
<p>
  Writing technical blog posts deeply reinforces analytical comprehension:
</p>

<ul class="article-list">
  <li><strong>Structuring Complex Logic:</strong> Articulating intricate engineering concepts clearly for external audiences exposes personal comprehension gaps (The Feynman Technique).</li>
  <li><strong>Ethical Research & Citations:</strong> The accountability of public discourse instills lifelong habits of peer review, verification, and academic integrity.</li>
  <li><strong>Public Professional Portfolio:</strong> In corporate job interviews, a portfolio of analytical technical articles serves as tangible proof of deep competence far surpassing a traditional resume.</li>
</ul>',
  '/assets/img/e-learning.webp',
  '4 dk okuma',
  '4 min read',
  '2026-02-02'::DATE,
  'published',
  false,
  298
) ON CONFLICT (slug) DO NOTHING;


INSERT INTO public.articles (slug, slug_en, title, title_en, category, category_en, excerpt, excerpt_en, content_html, content_html_en, image_url, read_time, read_time_en, publish_date, status, is_featured, views)
VALUES (
  'basarili-bir-blog-icin-ipuclari',
  'actionable-guidelines-for-impactful-academic-writing',
  'Başarılı Bir Blog İçin İpuçları',
  'Actionable Guidelines for Impactful Academic Thought Leadership',
  'Akademik İletişim',
  'Academic Communication',
  'Akademik çalışmaların ve profesyonel birikimin yalnızca kapalı çevrelerde kalmayıp geniş kitlelere ulaşması için stratejik ve sürdürülebilir bir blog mimarisi kurulmalıdır.',
  'To ensure scientific research and professional expertise extend beyond closed academic circles to broad audiences, a strategic, readable, and sustainable publishing architecture is essential.',
  '<p class="article-lead">
  Blog yazmak, kişisel marka inşası, akademik görünürlük ve düşünce liderliği için güçlü bir kaldıraçtır. Ancak başarılı ve etki yaratan bir blog oluşturmak, yalnızca klavye başına geçmekle değil; stratejik planlama, okuyucu psikolojisi ve metodolojik disiplinle mümkündür.
</p>

<h2>Hedef Kitlenizin Sorunlarına Çözüm Üretin</h2>
<p>
  Başarılı bir blogun ilk kuralı, yazarı değil okuyucuyu merkeze almasıdır:
</p>

<ul class="article-list">
  <li><strong>Kiminle Konuşuyorsunuz?</strong> Hitap ettiğiniz kitle lisans öğrencileri mi, fabrika müdürleri mi yoksa araştırmacılar mı? Dil tonunuz ve terim kullanımınız buna göre ayarlanmalıdır.</li>
  <li><strong>Hangi Sorunları Çözüyorsunuz?</strong> Yazılarınız doğrudan okuyucunun aradığı bir soruna pratik ve bilimsel bir reçete sunmalıdır.</li>
</ul>

<h2>Kaliteli ve Özgün İçerik Üretimi</h2>
<p>
  Dijital kirlilik çağında sadece özgün ve güvenilir içeriğe sahip bloglar ayakta kalabilir:
</p>

<ul class="article-list">
  <li><strong>Derinlikli Araştırma:</strong> Yüzeysel tespitler yerine istatistiklerle, ulusal/uluslararası standartlarla ve akademik literatürle desteklenmiş argümanlar sunun.</li>
  <li><strong>Kendi Sesinizi Geliştirin:</strong> Bilgiyi yapay zeka şablonları gibi tekdüze değil; amfideki, fabrikadaki ve danışmanlık masasındaki gerçek gözlemlerinizle harmanlayarak anlatın.</li>
  <li><strong>Okunabilir Formatlama:</strong> Gözü yoran uzun paragraflar yerine net ara başlıklar, vurucu maddeler ve şematik özetler kullanın.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "İçerik blogun kalbidir; ancak tutarlılık ve disiplin onun nabzıdır. Düzenli yayınlanmayan içerik, ne kadar kaliteli olursa olsun kalıcı bir etki yaratamaz."
  </blockquote>
</div>

<h2>SEO ve Dağıtım Kanalları</h2>
<p>
  Yazınızı ne kadar kusursuz yazarsanız yazın, hedef kitleniz ona ulaşamıyorsa emekleriniz heba olabilir:
</p>

<ul class="article-list">
  <li><strong>Arama Niyetine Uygun Başlıklar:</strong> İnsanların arama motorlarında sıkça sorduğu soruları tespit ederek başlık ve alt başlıklarınızı buna göre biçimlendirin.</li>
  <li><strong>Sosyal Medya ve Bülten:</strong> Yazı yayınlandığı anda LinkedIn profesyonel ağınızda ve e-posta listenizde duyurarak ilk okuyucu dalgasını yakalayın.</li>
</ul>',
  '<p class="article-lead">
  Digital publishing is a formidable catalyst for personal academic branding, scholarly visibility, and genuine thought leadership. Yet, creating a durable and influential platform demands far more than casual typing—it requires meticulous planning, an empathetic grasp of reader psychology, and methodological discipline.
</p>

<h2>Solve Authentic Problems for Your Readers</h2>
<p>
  The golden rule of impactful writing is centering the reader rather than the author:
</p>

<ul class="article-list">
  <li><strong>Target Audience Alignment:</strong> Are you speaking to undergraduate engineers, factory plant directors, or fellow research scientists? Calibrate your vocabulary and tone accordingly.</li>
  <li><strong>Actionable Problem Solving:</strong> Deliver concrete, scientifically grounded solutions to pressing industrial bottlenecks or educational hurdles.</li>
</ul>

<h2>Uncompromising Quality and Authentic Voice</h2>
<p>
  In an era saturated with generic, automated content, only authentic and rigorous analysis commands lasting attention:
</p>

<ul class="article-list">
  <li><strong>Evidence-Backed Arguments:</strong> Substantiate qualitative assertions with empirical statistics, ISO/TÜBİTAK standards, and peer-reviewed literature citations.</li>
  <li><strong>Authentic Field Observation:</strong> Combine theoretical rigor with observations gathered firsthand from shop floors, conference halls, and consulting engagements.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "Content is the heart of thought leadership; consistency and intellectual honesty are its lifeblood."
  </blockquote>
</div>',
  '/assets/img/blog.webp',
  '4 dk okuma',
  '4 min read',
  '2026-02-02'::DATE,
  'published',
  false,
  345
) ON CONFLICT (slug) DO NOTHING;


INSERT INTO public.articles (slug, slug_en, title, title_en, category, category_en, excerpt, excerpt_en, content_html, content_html_en, image_url, read_time, read_time_en, publish_date, status, is_featured, views)
VALUES (
  'endustri-4-ve-karar-destek-sistemleri',
  'industry-4-and-decision-support-systems',
  'Endüstri 4.0 ve Dijital Dönüşümde Karar Destek Sistemleri',
  'Industry 4.0 and Decision Support Systems in Digital Transformation',
  'Endüstri & İnovasyon',
  'Industry & Innovation',
  'Sanayi kuruluşlarının dijital olgunluk seviyeleri, karar verme süreçlerinde veri analitiği ve optimizasyon algoritmalarının rolü, üniversite-sanayi ortak AR-GE projelerinin saha başarısı.',
  'Industrial digital maturity levels, the strategic role of data analytics and optimization algorithms in executive decision making, and real-world success factors in university-industry R&D collaborations.',
  '<p class="article-lead">
  Dijital dönüşüm; sadece fabrikalara sensörler takmak veya yeni yazılım lisansları satın almaktan ibaret değildir. Dönüşümün gerçek değeri, sahadan akan büyük verinin stratejik, taktiksel ve operasyonel kararlara dönüştürülebilmesinde saklıdır. Karar Destek Sistemleri (KDS), bu dönüşümün analitik omurgasını oluşturur.
</p>

<h2>Veri Zenginliği İçinde Karar Yoksulluğu Yaşamamak</h2>
<p>
  Gelişen IoT teknolojileriyle modern üretim tesisleri her saniye gigabaytlarca veri üretmektedir. Ancak bu veriyi anlamlı karar modellerine dönüştürmeyen şirketler "veri zengini ama karar yoksulu" durumuna düşmektedir:
</p>

<ul class="article-list">
  <li><strong>Çok Kriterli Karar Verme (ÇKKV):</strong> Tedarikçi seçiminden depo yeri tespitine, teknoloji yatırımından yeşil lojistik rotalamaya kadar çelişen hedefler arasında optimum denge kurulmalıdır.</li>
  <li><strong>Matematiksel Modelleme & Optimizasyon:</strong> İnsan sezgisinin yetersiz kaldığı karmaşık montaj hatlarında tam sayılı programlama ve meta-sezgisel algoritmalar devreye sokulmalıdır.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "Dijital olgunluğa ulaşmanın yolu, tecrübeyi inkar etmekten değil; tecrübeyi matematiksel modeller ve analitik doğrulamalarla güçlendirmekten geçer."
  </blockquote>
</div>

<h2>TÜBİTAK DDX Modeli ve Dijital Olgunluk</h2>
<p>
  Kurumların dijital dönüşüm yatırımlarında en büyük risk, mevcut durumlarını doğru teşhis etmeden plansız teknoloji yatırımlarına girişmeleridir:
</p>

<ul class="article-list">
  <li><strong>Bağımsız Olgunluk Değerlendirmesi:</strong> Süreçler, organizasyonel yapı ve teknoloji altyapısı ulusal/uluslararası standartlarla ölçülmelidir.</li>
  <li><strong>Yol Haritası ve Fazlama:</strong> Hangi sürecin ne zaman ve hangi ROI (yatırım geri dönüş) hedefiyle dijitalleşeceği önceden modellenmelidir.</li>
</ul>

<h2>Üniversite-Sanayi Ortak Çözüm Mimarisi</h2>
<p>
  Sanayinin sahadaki gerçek kısıtları ile üniversitenin metodolojik derinliği bir araya geldiğinde, hem kurumlara rekabet avantajı sağlayan ödüllü modeller doğmakta hem de ülkemizin katma değerli üretim kapasitesi yükselmektedir.
</p>',
  '<p class="article-lead">
  Digital transformation extends far beyond mounting IoT sensors on machinery or purchasing enterprise software licenses. The true return on investment lies in converting telemetry streams into optimized strategic, tactical, and operational executive decisions. Decision Support Systems (DSS) constitute the analytical bedrock of this transformation.
</p>

<h2>Escaping ''Data Wealth, Decision Poverty''</h2>
<p>
  Modern smart factories generate gigabytes of sensor telemetry every second. Yet, organizations failing to funnel this telemetry into mathematical models find themselves "data rich, but decision poor":
</p>

<ul class="article-list">
  <li><strong>Multi-Criteria Decision Making (MCDM):</strong> From vendor qualification and facility location to green logistics routing, companies must balance competing objectives through objective weighting (AHP, TOPSIS, VIKOR).</li>
  <li><strong>Operations Research & Optimization:</strong> Where human intuition falters under complex constraints, integer programming and metaheuristic algorithms deliver optimal schedules and lowest-cost solutions.</li>
</ul>

<div class="article-quote-box">
  <i class="fas fa-quote-left"></i>
  <blockquote>
    "True digital maturity is never achieved by discarding executive experience, but by empowering that experience with algorithmic precision and mathematical verification."
  </blockquote>
</div>

<h2>TÜBİTAK DDX Model & Strategic Digital Maturity</h2>
<p>
  The gravest risk in corporate digitization is embarking on costly technology procurement without first diagnosing operational maturity:
</p>

<ul class="article-list">
  <li><strong>Objective Maturity Audits:</strong> Evaluating business processes, human capital readiness, and infrastructure against rigorous national and international benchmarks.</li>
  <li><strong>Phased Roadmapping:</strong> Defining precisely which operations to automate, when, and against what measurable return on investment (ROI).</li>
</ul>

<h2>University-Industry Joint Solution Architecture</h2>
<p>
  When real industrial constraints meet the methodological depth of academic research, enterprises gain sustainable competitive advantages while elevating national technological capability.
</p>',
  '/assets/img/endustri-4.0-sanayi-devrimi_1.webp',
  '5 dk okuma',
  '5 min read',
  '2026-02-15'::DATE,
  'published',
  true,
  683
) ON CONFLICT (slug) DO NOTHING;


-- 3. AKADEMİK YAYINLAR

INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
  'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
  'makale',
  'Özgün Makale',
  'Original Article',
  2026,
  'Journal of Turkish Operations Management',
  'Journal of Turkish Operations Management',
  'Bulur, M., Özceylan, E., Çetinkaya, C.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  true
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'An ERP Based Industry 4.0 Maturity Model Proposal',
  'An ERP Based Industry 4.0 Maturity Model Proposal',
  'makale',
  'Özgün Makale',
  'Original Article',
  2024,
  'Çukurova Üniversitesi Mühendislik Fakültesi dergisi',
  'Çukurova Üniversitesi Mühendislik Fakültesi dergisi',
  'Elibal, K., Özceylan, E., Çetinkaya, C.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  true
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Suriye Mülteci Kamplarının ve İnsani Yardım Depo Konumlarının Coğrafi Bilgi Sistemi (CBS) ve Doğrusal Programlama ile Modellenmesi',
  'Suriye Mülteci Kamplarının ve İnsani Yardım Depo Konumlarının Coğrafi Bilgi Sistemi (CBS) ve Doğrusal Programlama ile Modellenmesi',
  'makale',
  'Özgün Makale',
  'Original Article',
  2023,
  'Cukurova Universitesi Muhendislik-Mimarlik Fakultesi Dergisi',
  'Cukurova Universitesi Muhendislik-Mimarlik Fakultesi Dergisi',
  'Atay, M., Alhamad, M., Çetinkaya, C., Ulusam, S. S.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Comparative analysis with topic modeling and word embedding methods after the Aegean Sea earthquake on Twitter',
  'Comparative analysis with topic modeling and word embedding methods after the Aegean Sea earthquake on Twitter',
  'makale',
  'Özgün Makale',
  'Original Article',
  2023,
  'Evolving Systems',
  'Evolving Systems',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A mass vaccination site selection problem: An application of GIS and entropy-based MAUT approach',
  'A mass vaccination site selection problem: An application of GIS and entropy-based MAUT approach',
  'makale',
  'Özgün Makale',
  'Original Article',
  2023,
  'Socio-Economic Planning Sciences',
  'Socio-Economic Planning Sciences',
  'Çetinkaya, C., Erbaş, M., Kabak, M., Özceylan, E.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Study to Analyze the Impacts of COVID-19 on The Textile Industry: Evidence from Bursa, Turkey',
  'A Study to Analyze the Impacts of COVID-19 on The Textile Industry: Evidence from Bursa, Turkey',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2022,
  '5th European Conference on Industrial Engineering and Operations Management',
  '5th European Conference on Industrial Engineering and Operations Management',
  'Bulur, M., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'An eco-friendly evaluation for locating wheat processing plants: an integrated approach based on interval type-2 fuzzy AHP and COPRAS',
  'An eco-friendly evaluation for locating wheat processing plants: an integrated approach based on interval type-2 fuzzy AHP and COPRAS',
  'makale',
  'Özgün Makale',
  'Original Article',
  2022,
  'Soft Computing',
  'Soft Computing',
  'Çetinkaya, C., Özkan, B., Özceylan, E., Haffar, S.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Comparative analysis with topic modeling and word embedding methods after the Aegean Sea earthquake on Twitter',
  'Comparative analysis with topic modeling and word embedding methods after the Aegean Sea earthquake on Twitter',
  'makale',
  'Özgün Makale',
  'Original Article',
  2022,
  'Evolving Systems',
  'Evolving Systems',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A novel approach for text categorization by applying hybrid genetic bat algorithm through feature extraction and feature selection methods',
  'A novel approach for text categorization by applying hybrid genetic bat algorithm through feature extraction and feature selection methods',
  'makale',
  'Özgün Makale',
  'Original Article',
  2022,
  'Expert Systems With Applications',
  'Expert Systems With Applications',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Application of named entity recognition on tweets during earthquake disaster: a deep learning-based approach',
  'Application of named entity recognition on tweets during earthquake disaster: a deep learning-based approach',
  'makale',
  'Özgün Makale',
  'Original Article',
  2022,
  'Soft Computing',
  'Soft Computing',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Assessing the Emergency Assembly Areas Using Maximum Coverage Location Analysis: A Case of Gaziantep University',
  'Assessing the Emergency Assembly Areas Using Maximum Coverage Location Analysis: A Case of Gaziantep University',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2022,
  'International Scientific-Technical Conference MANUFACTURING',
  'International Scientific-Technical Conference MANUFACTURING',
  'Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Kernel Density Estimation for Tracking Important Topics on a Map during the Earthquake',
  'Kernel Density Estimation for Tracking Important Topics on a Map during the Earthquake',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2021,
  '11th International Symposium on Intelligent Manufacturing and Service Systems',
  '11th International Symposium on Intelligent Manufacturing and Service Systems',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Dry Port Site Selection for Gaziantep',
  'Dry Port Site Selection for Gaziantep',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2021,
  '11th International Symposium on Intelligent Manufacturing and Service Systems',
  '11th International Symposium on Intelligent Manufacturing and Service Systems',
  'Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Content analyses of the international federation of red cross and red crescent societies (ifrc) based on machine learning techniques through twitter',
  'Content analyses of the international federation of red cross and red crescent societies (ifrc) based on machine learning techniques through twitter',
  'makale',
  'Özgün Makale',
  'Original Article',
  2021,
  'NATURAL HAZARDS',
  'NATURAL HAZARDS',
  'Dereli, T., Eligüzel, N., Çetinkaya, C.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Analysis of Potential High-Speed Rail Routes: A Case of GIS-Based Multicriteria Evaluation in Turkey',
  'Analysis of Potential High-Speed Rail Routes: A Case of GIS-Based Multicriteria Evaluation in Turkey',
  'makale',
  'Özgün Makale',
  'Original Article',
  2021,
  'JOURNAL OF URBAN PLANNING AND DEVELOPMENT',
  'JOURNAL OF URBAN PLANNING AND DEVELOPMENT',
  'Özceylan, E., Erbaş, M., Çetinkaya, C., Kabak, M.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A state-of-art optimization method for analyzing the tweets of earthquake-prone region',
  'A state-of-art optimization method for analyzing the tweets of earthquake-prone region',
  'makale',
  'Özgün Makale',
  'Original Article',
  2021,
  'NEURAL COMPUTING &amp; APPLICATIONS',
  'NEURAL COMPUTING &amp; APPLICATIONS',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Logistics Performance Index Review: A Glance at the World’s Best and Worst Ten Performances',
  'A Logistics Performance Index Review: A Glance at the World’s Best and Worst Ten Performances',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2020,
  '7th International Conference on Logistics and Supply Chain Management, Tehran, Iran.',
  '7th International Conference on Logistics and Supply Chain Management, Tehran, Iran.',
  'Çetinkaya, C., Özceylan, E.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Lojistik ve Tedarik Zinciri Yönetiminde Coğrafi Bilgi Sistemi Tabanlı Çok Kriterli Karar Verme Verme Yaklaşımları',
  'Lojistik ve Tedarik Zinciri Yönetiminde Coğrafi Bilgi Sistemi Tabanlı Çok Kriterli Karar Verme Verme Yaklaşımları',
  'makale',
  'Özgün Makale',
  'Original Article',
  2020,
  'LODER',
  'LODER',
  'Özceylan, E., Çetinkaya, C.',
  'Endekste taranmıyor',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Comparison of different machine learning techniques on location extraction by utilizing geo-tagged tweets: A case study',
  'Comparison of different machine learning techniques on location extraction by utilizing geo-tagged tweets: A case study',
  'makale',
  'Özgün Makale',
  'Original Article',
  2020,
  'Advanced Engineering Informatics',
  'Advanced Engineering Informatics',
  'Eligüzel, N., Çetinkaya, C., Dereli, T.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Meta-Analysis of Post-Graduate Theses in Industrial Engineering Area of Turkish Universities: Trends and Observations',
  'A Meta-Analysis of Post-Graduate Theses in Industrial Engineering Area of Turkish Universities: Trends and Observations',
  'makale',
  'Özgün Makale',
  'Original Article',
  2020,
  'Pamukkale Üniversitesi Mühendislik Bilimleri Dergisi',
  'Pamukkale Üniversitesi Mühendislik Bilimleri Dergisi',
  'Çetinkaya, C., Uslu, A., Özceylan, E., Hayirsöz, M.',
  'ESCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A multi-criteria spatial analysis using GIS to evaluate potential sites for a new border gate on Turkey’s Syria frontier',
  'A multi-criteria spatial analysis using GIS to evaluate potential sites for a new border gate on Turkey’s Syria frontier',
  'makale',
  'Özgün Makale',
  'Original Article',
  2020,
  'European Journal of Industrial Engineering',
  'European Journal of Industrial Engineering',
  'Kabak, M., Özceylan, E., Erbaş, M., Çetinkaya, C.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'EVALUATION OF TURKEY’S WASTEWATER MANAGEMENT PERFORMANCE IN TERMS OF SEVERAL VARIABLES',
  'EVALUATION OF TURKEY’S WASTEWATER MANAGEMENT PERFORMANCE IN TERMS OF SEVERAL VARIABLES',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'The 3rd International Scientific-Technical Conference, Water Supply and Wastewater Disposal, Designing, Construction, Operation and Monitoring',
  'The 3rd International Scientific-Technical Conference, Water Supply and Wastewater Disposal, Designing, Construction, Operation and Monitoring',
  'Korkmaz, İ. H., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A GIS-based DANP-VIKOR approach to evaluate R&amp;amp;D performance of Turkish cities',
  'A GIS-based DANP-VIKOR approach to evaluate R&amp;amp;D performance of Turkish cities',
  'makale',
  'Özgün Makale',
  'Original Article',
  2019,
  'Kybernetes',
  'Kybernetes',
  'Özkan, B., Özceylan, E., Korkmaz, İ. H., Çetinkaya, C.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Post-graduate Thesis on Logistics and Supply Chain in Turkey: A Bibliometric Analysis',
  'Post-graduate Thesis on Logistics and Supply Chain in Turkey: A Bibliometric Analysis',
  'makale',
  'Özgün Makale',
  'Original Article',
  2019,
  'Gaziantep University Journal of Social Sciences',
  'Gaziantep University Journal of Social Sciences',
  'Korkmaz, İ. H., Çetinkaya, C.',
  'TR DİZİN',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A GIS-based DANP-VIKOR approach to evaluate RD performance of Turkish cities',
  'A GIS-based DANP-VIKOR approach to evaluate RD performance of Turkish cities',
  'makale',
  'Özgün Makale',
  'Original Article',
  2019,
  'KYBERNETES',
  'KYBERNETES',
  'Özkan, B., Özceylan, E., Korkmaz, İ. H., Çetinkaya, C.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Testing of Tree-Seed Algorithm on P-Median Benchmark Problems',
  'Testing of Tree-Seed Algorithm on P-Median Benchmark Problems',
  'makale',
  'Özgün Makale',
  'Original Article',
  2019,
  'Sigma Journal of Engineering and Natural Sciences',
  'Sigma Journal of Engineering and Natural Sciences',
  'Eligüzel, İ. M., Özceylan, E., Çetinkaya, C.',
  'Emerging SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Benchmarking Study for Evaluating Two Management Information Systems Departments in Turkey',
  'A Benchmarking Study for Evaluating Two Management Information Systems Departments in Turkey',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Benchmarking Of Two Market Leader Companies by UsingAHP Technique',
  'Benchmarking Of Two Market Leader Companies by UsingAHP Technique',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'Çetinkaya, C., Kenger, Ö. N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Analysis of Variables Affecting the Energy Demand in Turkey Through Neural-Network Approach',
  'Analysis of Variables Affecting the Energy Demand in Turkey Through Neural-Network Approach',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Location Extraction of Geo-Tagged Tweets: A Case Study',
  'Location Extraction of Geo-Tagged Tweets: A Case Study',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  '10th InternationalSymposium on Intelligent Manufacturing and Service',
  '10th InternationalSymposium on Intelligent Manufacturing and Service',
  'Dereli, T., Çetinkaya, C., Eligüzel, N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Bibliometrics Analysis for Location Extraction Methods for Twitter Users',
  'A Bibliometrics Analysis for Location Extraction Methods for Twitter Users',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  '10th International Symposium onIntelligent Manufacturing and Service Systems',
  '10th International Symposium onIntelligent Manufacturing and Service Systems',
  'Dereli, T., Çetinkaya, C., Eligüzel, N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Research On Organizational Cynicism Of Automotive Spare Parts Sales Sector Employees',
  'A Research On Organizational Cynicism Of Automotive Spare Parts Sales Sector Employees',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'ICHES Uluslararası İnsani Bilimler ve Eğitim Bilimleri Kongresi',
  'ICHES Uluslararası İnsani Bilimler ve Eğitim Bilimleri Kongresi',
  'Korkmaz, İ. H., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Analyzing the Gaziantep Tram Operating Plan: Comments and Suggestions',
  'Analyzing the Gaziantep Tram Operating Plan: Comments and Suggestions',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  '3rd International Conference on Mathematics, Engineering, Natural Medical Sciences',
  '3rd International Conference on Mathematics, Engineering, Natural Medical Sciences',
  'Özceylan, E., Güzel, D., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Measuring the Green Campus Awareness of University Students: An Application in Gaziantep and Hasan Kalyoncu Universities',
  'Measuring the Green Campus Awareness of University Students: An Application in Gaziantep and Hasan Kalyoncu Universities',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2019,
  'International Eurasia Congress on Multidisciplinary Studies-III',
  'International Eurasia Congress on Multidisciplinary Studies-III',
  'Eligüzel, İ. M., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Management Information Systems Postgraduate Theses Analysis of Turkish Universities',
  'Management Information Systems Postgraduate Theses Analysis of Turkish Universities',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'INES 2018',
  'INES 2018',
  'Çetinkaya, C., Korkmaz, İ. H.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Gaziantep Kent Lojistiğine Genel Bakış: Trafik Problemleri ve Çözüm Önerileri',
  'Gaziantep Kent Lojistiğine Genel Bakış: Trafik Problemleri ve Çözüm Önerileri',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'INES 2018',
  'INES 2018',
  'Özceylan, E., Çetinkaya, C., Korkmaz, İ. H.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Analysis of Academic Publications in the Field of Industrial Engineering in Turkey',
  'Analysis of Academic Publications in the Field of Industrial Engineering in Turkey',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '1st International Technology Sciences and Design Symposium',
  '1st International Technology Sciences and Design Symposium',
  'Özceylan, A., Özceylan, E., Çetinkaya, C., Özkan, B.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Potential Applications of Novel Meta-Heuristic Algorithms in Industrial Engineering Problems',
  'Potential Applications of Novel Meta-Heuristic Algorithms in Industrial Engineering Problems',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '38. Yöneylem Araştırması ve Endüstri Mühendisliği Ulusal Kongresi',
  '38. Yöneylem Araştırması ve Endüstri Mühendisliği Ulusal Kongresi',
  'Eligüzel, İ. M., Özceylan, E., Çetinkaya, C.',
  'Özet bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'SİS BİLİŞİM SİSTEMİ VE LOJİSTİK FAALİYETLER ÜZERİNDEKİ OLASI ETKİLERİ',
  'SİS BİLİŞİM SİSTEMİ VE LOJİSTİK FAALİYETLER ÜZERİNDEKİ OLASI ETKİLERİ',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '5. ULUSLARARASI MATEMATİK, MÜHENDİSLİK VE FEN VE SAĞLIK BİLİMLERİ KONGRESİ',
  '5. ULUSLARARASI MATEMATİK, MÜHENDİSLİK VE FEN VE SAĞLIK BİLİMLERİ KONGRESİ',
  'Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Quality Function Deployment Implementation on Educational Curriculum of Industrial Engineering in University of Gaziantep',
  'Quality Function Deployment Implementation on Educational Curriculum of Industrial Engineering in University of Gaziantep',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'Global Joint Conference on Industrial Engineering and Its Application Areas',
  'Global Joint Conference on Industrial Engineering and Its Application Areas',
  'Çetinkaya, C., Kenger, Ö. N., Diri, Z., Özceylan, E.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Designing A Fuzzy Logic Controller For A Single Intersection: A Case Study In Gaziantep',
  'Designing A Fuzzy Logic Controller For A Single Intersection: A Case Study In Gaziantep',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Sigma Journal of Engineering and Natural Sciences',
  'Sigma Journal of Engineering and Natural Sciences',
  'Dereli, T., Çetinkaya, C., Çelik, N.',
  'ESCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'İnovasyon Yönetimi Süreçlerini Etkileyen Faktörlerin Kahramanmaraş’ta Faaliyet Gösteren Kobiler Üzerinden İncelenmesi',
  'İnovasyon Yönetimi Süreçlerini Etkileyen Faktörlerin Kahramanmaraş’ta Faaliyet Gösteren Kobiler Üzerinden İncelenmesi',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Research Studies Anatolia Journal',
  'Research Studies Anatolia Journal',
  'Korkmaz, İ. H., Taşkesen, A. C., Çetinkaya, C.',
  'CITE Factor, ASOS Index, European Scientific Journal Index',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Evaluation of Natural Gas Strategies of Turkey in East Mediterranean Region: A Strengths-Weaknesses-Opportunities-Threats and Analytic Network Process Approach',
  'Evaluation of Natural Gas Strategies of Turkey in East Mediterranean Region: A Strengths-Weaknesses-Opportunities-Threats and Analytic Network Process Approach',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Technological and Economic Development of Economy',
  'Technological and Economic Development of Economy',
  'Genç, T., Kabak, M., Özceylan, E., Çetinkaya, C.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Resource Constrained Project Scheduling with Stochastic Resources',
  'Resource Constrained Project Scheduling with Stochastic Resources',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Journal of Applied Research on Industrial Engineering',
  'Journal of Applied Research on Industrial Engineering',
  'Uysal, F., İşleyen, S. K., Çetinkaya, C.',
  'DOAJ',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Risk-Based Location-Allocation Approach for Weapon Logistics',
  'A Risk-Based Location-Allocation Approach for Weapon Logistics',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Logistics',
  'Logistics',
  'Çetinkaya, C., Haffar, S.',
  'DOAJ',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'The location routing problem with arc time windows for terror regions: a mixed integer formulation',
  'The location routing problem with arc time windows for terror regions: a mixed integer formulation',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Journal of Industrial and Production Engineering',
  'Journal of Industrial and Production Engineering',
  'Çetinkaya, C., Gökçen, H., Karaoğlan, İ.',
  'EI: Engineering Index',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Evaluation of Ecotourism Sites: A GIS-based multi-criteria decision analysis',
  'Evaluation of Ecotourism Sites: A GIS-based multi-criteria decision analysis',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'KYBERNETES',
  'KYBERNETES',
  'Çetinkaya, C., Kabak, M., Erbaş, M., Özceylan, E.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Optimal Siting of Electric Vehicle Charging Stations: A GIS-Based Fuzzy Multi-Criteria Decision Analysis',
  'Optimal Siting of Electric Vehicle Charging Stations: A GIS-Based Fuzzy Multi-Criteria Decision Analysis',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'ENERGY',
  'ENERGY',
  'Erbaş, M., Kabak, M., Özceylan, E., Çetinkaya, C.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A GIS-based MCDM Approach for the Evaluation of Bike-share Stations',
  'A GIS-based MCDM Approach for the Evaluation of Bike-share Stations',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'JOURNAL OF CLEANER PRODUCTION',
  'JOURNAL OF CLEANER PRODUCTION',
  'Kabak, M., Erbaş, M., Çetinkaya, C., Özceylan, E.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Do Technology Trigger Unemployment and Unhappiness?',
  'Do Technology Trigger Unemployment and Unhappiness?',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Kastamonu Üniversitesi İktisadi ve İdari Bilimler Fakültesi Dergisi',
  'Kastamonu Üniversitesi İktisadi ve İdari Bilimler Fakültesi Dergisi',
  'Dereli, T., Çetinkaya, C.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Increasing School Access in Azaz City, Syria: A GIS-based Set Covering Model',
  'Increasing School Access in Azaz City, Syria: A GIS-based Set Covering Model',
  'makale',
  'Özgün Makale',
  'Original Article',
  2018,
  'Harita Dergisi',
  'Harita Dergisi',
  'Çetinkaya, C., Dabbaa, A., Özceylan, E., Erbaş, M.',
  'TR DİZİN',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'POTENTIAL APPLICATIONS OF INDUSTRY 4.0 COMPONENTS INLOGISTICS MANAGEMENT',
  'POTENTIAL APPLICATIONS OF INDUSTRY 4.0 COMPONENTS INLOGISTICS MANAGEMENT',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '16th International Logistics and Supply Chain Congress',
  '16th International Logistics and Supply Chain Congress',
  'Eligüzel, İ. M., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Response of Twitter Users to Earthquakes in Turkey',
  'Response of Twitter Users to Earthquakes in Turkey',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'ICAII4.0 - International Conference on Artificial Intelligence towards Industry 4.0',
  'ICAII4.0 - International Conference on Artificial Intelligence towards Industry 4.0',
  'Dereli, T., Çelik, N., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Application of Tree-Seed Algorithm to the P-Median Problem',
  'Application of Tree-Seed Algorithm to the P-Median Problem',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'International Conference on Artificial Intelligence towards Industry 4.0',
  'Eligüzel, İ. M., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Classification of Student Expectations by Using Kano/AHP Model: A Case Study',
  'Classification of Student Expectations by Using Kano/AHP Model: A Case Study',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'The IRES International Conference',
  'The IRES International Conference',
  'Çetinkaya, C., Özceylan, E., Korkmaz, İ. H.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Analysis for Neuromarketing Perception in Gaziantep University',
  'Analysis for Neuromarketing Perception in Gaziantep University',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '1. Uluslararası Sosyal Bilimler Kongresi',
  '1. Uluslararası Sosyal Bilimler Kongresi',
  'Özceylan, A., Korkmaz, İ. H., Çetinkaya, C., Özceylan, E.',
  'Özet bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Review Trial on Impacts of the Embargo on the Iranian Economy',
  'A Review Trial on Impacts of the Embargo on the Iranian Economy',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  'International Conference on Economics and Social Sciences',
  'International Conference on Economics and Social Sciences',
  'Korkmaz, İ. H., Özceylan, A., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'The Location-Allocation Analysis Of RD Centers With Regard To Universities And Technoparks',
  'The Location-Allocation Analysis Of RD Centers With Regard To Universities And Technoparks',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '3rd International Conference on Computational Mathematics and Engineering Sciences',
  '3rd International Conference on Computational Mathematics and Engineering Sciences',
  'Özceylan, E., Çetinkaya, C., Özceylan, A.',
  'Özet bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Tabu Search Approach for a Vehicle Routing Problem Arising in a Logistics Company',
  'A Tabu Search Approach for a Vehicle Routing Problem Arising in a Logistics Company',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2018,
  '3rd International Conference on Computational Mathematics and Engineering Sciences',
  '3rd International Conference on Computational Mathematics and Engineering Sciences',
  'Çetinkaya, C., Özceylan, E.',
  'Özet bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Türkiye’deki İllerin Lojistik İstatistikleri Açısından K-Ortalamalar Yöntemi ile Kümelenmesi',
  'Türkiye’deki İllerin Lojistik İstatistikleri Açısından K-Ortalamalar Yöntemi ile Kümelenmesi',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  '4. International Regional Development Conference',
  '4. International Regional Development Conference',
  'Uslu, A., Çetinkaya, C., Özceylan, E., İşleyen, S. K., Mete, S.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Consumer Ethnocentrism: An Application of CEESCALE on Syrian Refugees',
  'Consumer Ethnocentrism: An Application of CEESCALE on Syrian Refugees',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Gaziantep University Journal of Social Sciences',
  'Gaziantep University Journal of Social Sciences',
  'Paylan, M. A., Çetinkaya, C., Özceylan, E., Dabbaa, A.',
  'TR DİZİN',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Bike Sharing Station Site Selection for Gaziantep',
  'Bike Sharing Station Site Selection for Gaziantep',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Sigma Journal of Engineering and Natural Sciences',
  'Sigma Journal of Engineering and Natural Sciences',
  'Çetinkaya, C.',
  'ESCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Impacts of Additive Manufacturing on Supply Chain Flow: A Simulation Approach in Healthcare Industry',
  'Impacts of Additive Manufacturing on Supply Chain Flow: A Simulation Approach in Healthcare Industry',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Logistics',
  'Logistics',
  'Özceylan, E., Çetinkaya, C., Demirel, N., Sabirlioğlu, O.',
  'DOAJ - Directory of Open Access Journals',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A closed lopp supply chain network design for automotive industry in Turkey',
  'A closed lopp supply chain network design for automotive industry in Turkey',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Computers and Industrial Engineering',
  'Computers and Industrial Engineering',
  'Özceylan, E., Demirel, N., Çetinkaya, C., Demirel, E.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Optimizing the location-allocation problem of pharmacy warehouses: A case study in Gaziantep',
  'Optimizing the location-allocation problem of pharmacy warehouses: A case study in Gaziantep',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'An International Journal of Optimization and Control: Theories Applications (IJOCTA)',
  'An International Journal of Optimization and Control: Theories Applications (IJOCTA)',
  'Özceylan, E., Uslu, A., Erbaş, M., Çetinkaya, C., İşleyen, S. K.',
  'EBSCO',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Organize Sanayi Bölgelerinin Hiyerarşik K-ortalamalar Yöntemi ile Analizi',
  'Organize Sanayi Bölgelerinin Hiyerarşik K-ortalamalar Yöntemi ile Analizi',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Türk Sosyal Bilimler Araştırmaları Dergisi',
  'Türk Sosyal Bilimler Araştırmaları Dergisi',
  'Uslu, A., Çetinkaya, C., Özceylan, E., İşleyen, S. K.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A GIS-based Risk Reduction Approach for the Hazardous Materials Routing Problem in Gaziantep',
  'A GIS-based Risk Reduction Approach for the Hazardous Materials Routing Problem in Gaziantep',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Human and Ecological Risk Assessment: An International Journal',
  'Human and Ecological Risk Assessment: An International Journal',
  'Özceylan, E., Erbaş, M., Çetinkaya, C., Kabak, M.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  '3D Printer Selection by Using Fuzzy Analytic Hierarchy Process and PROMETHEE',
  '3D Printer Selection by Using Fuzzy Analytic Hierarchy Process and PROMETHEE',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'International Journal Of Informatics Technologies',
  'International Journal Of Informatics Technologies',
  'Çetinkaya, C., Kabak, M., Özceylan, E.',
  'EBSCO',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Vehicle Routing Problem in Post-Disaster Humanitarian Relief Logistics: A Case Study in Ankara',
  'Vehicle Routing Problem in Post-Disaster Humanitarian Relief Logistics: A Case Study in Ankara',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Sigma Journal of Engineering and Natural Sciences',
  'Sigma Journal of Engineering and Natural Sciences',
  'Uslu, A., Çetinkaya, C., İşleyen, S. K.',
  'ESCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Üniversite Öğrencilerinin Yeşil Satın Alma Tutumlarının İncelenmesine Yönelik Bir Araştırma: Gaziantep Üniversitesi Örneği',
  'Üniversite Öğrencilerinin Yeşil Satın Alma Tutumlarının İncelenmesine Yönelik Bir Araştırma: Gaziantep Üniversitesi Örneği',
  'makale',
  'Özgün Makale',
  'Original Article',
  2017,
  'Gaziantep Üniversitesi Sosyal Bilimler Dergisi',
  'Gaziantep Üniversitesi Sosyal Bilimler Dergisi',
  'Çetinkaya, C., Özceylan, E.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Application of Quality Function Deployment Approach to Industrial Engineering Department: A Study in Gaziantep University',
  'Application of Quality Function Deployment Approach to Industrial Engineering Department: A Study in Gaziantep University',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  '19th International Conference on Business and Social Sciences',
  '19th International Conference on Business and Social Sciences',
  'Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Effects of Gross Domestic Product and International Trade on Logistic Performance: An Effect Observation Trial',
  'Effects of Gross Domestic Product and International Trade on Logistic Performance: An Effect Observation Trial',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  '19th International Conference on Business and Social Sciences',
  '19th International Conference on Business and Social Sciences',
  'Korkmaz, İ. H., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Solution Approach for Production Facility Assignment: An Automotive Subcontract Case',
  'A Solution Approach for Production Facility Assignment: An Automotive Subcontract Case',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  '19th International Conference on Business and Social Sciences',
  '19th International Conference on Business and Social Sciences',
  'Çetinkaya, C., Özceylan, E., Elibal, K.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Capacitated Facility Location-Allocation Problem With Location Risks: A Case Study For Military Weapon Allocation',
  'A Capacitated Facility Location-Allocation Problem With Location Risks: A Case Study For Military Weapon Allocation',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  'International Conference on Mathematics and Engineering',
  'International Conference on Mathematics and Engineering',
  'Çetinkaya, C., Haffar, S.',
  'Özet bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Ring Planning for University Campus by Using Set Covering Problem',
  'Ring Planning for University Campus by Using Set Covering Problem',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  'International Conference on Advances and Innovations in Engineering',
  'International Conference on Advances and Innovations in Engineering',
  'Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Is technology a tipping point for employment?',
  'Is technology a tipping point for employment?',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2017,
  '1st International Symposium on Multidisciplinary Studies and Innovative Technologies',
  '1st International Symposium on Multidisciplinary Studies and Innovative Technologies',
  'Dereli, T., Çetinkaya, C., Çelik, N.',
  'Özet bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Devriye Güzergâhı Optimizasyonu için Matematiksel Bir Model Yaklaşımı',
  'Devriye Güzergâhı Optimizasyonu için Matematiksel Bir Model Yaklaşımı',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  '5. Ulusal Lojistik ve Tedarik Zinciri Kongresi',
  '5. Ulusal Lojistik ve Tedarik Zinciri Kongresi',
  'Uslu, A., Özceylan, E., Çetinkaya, C., İşleyen, S. K., Erbaş, M.',
  'Tam metin bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Gaziantep Organize Sanayi Bölgesinde Tersine Lojistiğin Değerlendirilmesine Yönelik Bir Araştirma',
  'Gaziantep Organize Sanayi Bölgesinde Tersine Lojistiğin Değerlendirilmesine Yönelik Bir Araştirma',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  '5. Ulusal Lojistik ve Tedarik Zinciri Kongresi',
  '5. Ulusal Lojistik ve Tedarik Zinciri Kongresi',
  'Kazaz, F., Özceylan, E., Sesliokuyucu, O. S., Çetinkaya, C.',
  'Tam metin bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Developing a Decision Support System for Cost Time Trade off inProject Management',
  'Developing a Decision Support System for Cost Time Trade off inProject Management',
  'makale',
  'Özgün Makale',
  'Original Article',
  2016,
  'Industrial Engineering Letters',
  'Industrial Engineering Letters',
  'Takleef, F. M., Çetinkaya, C.',
  'EBSCO',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'GIS based Fuzzy MCDA Approach for Siting Refugee Camp A Case Study for Southeastern Turkey',
  'GIS based Fuzzy MCDA Approach for Siting Refugee Camp A Case Study for Southeastern Turkey',
  'makale',
  'Özgün Makale',
  'Original Article',
  2016,
  'International Journal of Disaster Risk Reduction',
  'International Journal of Disaster Risk Reduction',
  'Çetinkaya, C., Özceylan, E., Erbaş, M., Kabak, M.',
  'SCI-Expanded',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Türkiye’deki Suriyeli Geçici Barınma Merkezlerinin Durumu ve Senaryo Analizleri',
  'Türkiye’deki Suriyeli Geçici Barınma Merkezlerinin Durumu ve Senaryo Analizleri',
  'makale',
  'Özgün Makale',
  'Original Article',
  2016,
  'Birey ve Toplum',
  'Birey ve Toplum',
  'Çetinkaya, C., Erbaş, M., Özceylan, E.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Logistic Performance Evaluation of Cities in Turkey A GIS Based Multi Criteria Decision Analysis',
  'Logistic Performance Evaluation of Cities in Turkey A GIS Based Multi Criteria Decision Analysis',
  'makale',
  'Özgün Makale',
  'Original Article',
  2016,
  'Transportation Research Part A: Policy and Practice',
  'Transportation Research Part A: Policy and Practice',
  'Özceylan, E., Çetinkaya, C., Kabak, M., Erbaş, M.',
  'SSCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Web Based Geographic Information System for Health Care Management Gaziantep Example',
  'Web Based Geographic Information System for Health Care Management Gaziantep Example',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Conference on Computer Science and Engineering',
  'International Conference on Computer Science and Engineering',
  'Erbaş, M., Özceylan, E., Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Innovative Approaches In Supply Chain Management',
  'Innovative Approaches In Supply Chain Management',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Conference on Natural Science and Engineering',
  'International Conference on Natural Science and Engineering',
  'Çetinkaya, C., Özceylan, E., Dereli, T., Çelik, N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A GIS Based TOPSIS Approach to Evaluate Logistic Performance A Case Study on Cities of Turkey',
  'A GIS Based TOPSIS Approach to Evaluate Logistic Performance A Case Study on Cities of Turkey',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Conference on Natural Science and Engineering',
  'International Conference on Natural Science and Engineering',
  'Özceylan, E., Çetinkaya, C., Erbaş, M., Kabak, M.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Optimizing Locations of Pharmacy Warehouses using Location Allocation Models A Case Study in Gaziantep',
  'Optimizing Locations of Pharmacy Warehouses using Location Allocation Models A Case Study in Gaziantep',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Conference on Natural Science and Engineering',
  'International Conference on Natural Science and Engineering',
  'Uslu, A., Çetinkaya, C., Özceylan, E., İşleyen, S. K., Erbaş, M.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Ranking of Logistic Firms Websites Using Web Based Reputation',
  'Ranking of Logistic Firms Websites Using Web Based Reputation',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Research-to-Practice Conference on Social and Labor Relations and Human Resources Management in the Modern Period',
  'International Research-to-Practice Conference on Social and Labor Relations and Human Resources Management in the Modern Period',
  'Özceylan, E., Çetinkaya, C., Cengiz, E.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Comparison of Defuzzification Methods for Two Phased Intersection',
  'Comparison of Defuzzification Methods for Two Phased Intersection',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'International Conference on “Engineering Management and Technology',
  'International Conference on “Engineering Management and Technology',
  'Çelik, N., Çetinkaya, C., Dereli, T.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'AFAD Lojistik Depolarının Erişilebilirliğinin Tesis Yer Seçimi Modelleri ile Analizi',
  'AFAD Lojistik Depolarının Erişilebilirliğinin Tesis Yer Seçimi Modelleri ile Analizi',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'Yöneylem Araştırması ve Endüstri Mühendisliği 36. Ulusal Kongresi',
  'Yöneylem Araştırması ve Endüstri Mühendisliği 36. Ulusal Kongresi',
  'Uslu, A., Özceylan, E., Çetinkaya, C., İşleyen, S. K.',
  'Özet bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'A Mathematıcal Model For The J Degree Cyclic Flow Shop Robotic Cell With Multiple Robots And Collision Avoidance',
  'A Mathematıcal Model For The J Degree Cyclic Flow Shop Robotic Cell With Multiple Robots And Collision Avoidance',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'XIV. International Logistics And Supply Chain Congress',
  'XIV. International Logistics And Supply Chain Congress',
  'Elmi, A., Çetinkaya, C., Özceylan, E.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Planning Of Shuttle Bus In Gaziantep University Campus A GIS Approach',
  'Planning Of Shuttle Bus In Gaziantep University Campus A GIS Approach',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2016,
  'XIV. International Logistics And Supply Chain Congress',
  'XIV. International Logistics And Supply Chain Congress',
  'Erbaş, M., Özceylan, E., Çetinkaya, C., Elmi, A.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Küresel Rekabette Savunma Sanayii İnovasyonunun Önemi',
  'Küresel Rekabette Savunma Sanayii İnovasyonunun Önemi',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  'İnovasyon 2023 Ar-Ge ve İnovasyon Sempozyumu',
  'İnovasyon 2023 Ar-Ge ve İnovasyon Sempozyumu',
  'Çetinkaya, C.',
  'Tam metin bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Impacts Of 3d Printing On Supply Chain Management',
  'Impacts Of 3d Printing On Supply Chain Management',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  'The 13th International Logistics And Supply Chain Conference',
  'The 13th International Logistics And Supply Chain Conference',
  'Çetinkaya, C., Özceylan, E.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Avrupa da ve Türkiye de Lojistik Köyler',
  'Avrupa da ve Türkiye de Lojistik Köyler',
  'makale',
  'Özgün Makale',
  'Original Article',
  2015,
  'Target Gaziantep Üniversitesi Teknoloji Transfer Ofisi Dergisi',
  'Target Gaziantep Üniversitesi Teknoloji Transfer Ofisi Dergisi',
  'Çetinkaya, C., Özceylan, E.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Kentsel Lojistik',
  'Kentsel Lojistik',
  'makale',
  'Özgün Makale',
  'Original Article',
  2015,
  'İpekyolu Kalkınma Ajansı Dergisi',
  'İpekyolu Kalkınma Ajansı Dergisi',
  'Çetinkaya, C., Özceylan, E.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Gaziantep için Trafik Sinyalizasyon Modeli Uygulaması',
  'Gaziantep için Trafik Sinyalizasyon Modeli Uygulaması',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  'Transist 8. Uluslararası Ulaşım Teknolojileri Sempozyumu ve Fuarı',
  'Transist 8. Uluslararası Ulaşım Teknolojileri Sempozyumu ve Fuarı',
  'Dereli, T., Çetinkaya, C., Çelik, N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Resource Constrained Project Scheduling Problem with Stochastic Demand An Analytic Approach',
  'Resource Constrained Project Scheduling Problem with Stochastic Demand An Analytic Approach',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  'SMRLO&#x27;16 2016 : Second International Symposium on Stochastic Models in Reliability Engineering, Life Science and Operations Management',
  'SMRLO&#x27;16 2016 : Second International Symposium on Stochastic Models in Reliability Engineering, Life Science and Operations Management',
  'Furkan, U., İşleyen, S. K., Çetinkaya, C., Çelik, N.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Sürücü Psikolojisinin Gaziantep teki Trafik Kazaları Üzerine Etkisi',
  'Sürücü Psikolojisinin Gaziantep teki Trafik Kazaları Üzerine Etkisi',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  'Sürdürülebilir Ulaşım İçin Yol Ve Trafik Güvenliği Ulusal Kongresi ROTRASA',
  'Sürdürülebilir Ulaşım İçin Yol Ve Trafik Güvenliği Ulusal Kongresi ROTRASA',
  'Çelik, N., Çetinkaya, C., Dereli, T.',
  'Tam metin bildiri',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Closed Loop Supply Chain Network Design Problem based on Operational and Social Measures A Robust Possibilistic Programming Approach',
  'Closed Loop Supply Chain Network Design Problem based on Operational and Social Measures A Robust Possibilistic Programming Approach',
  'bildiri',
  'Bildiri',
  'Conference Paper',
  2015,
  '4th International Fuzzy Systems Symposium',
  '4th International Fuzzy Systems Symposium',
  'Özceylan, E., Khalaf, M. F., Pishvaee, M., Saman, Çetinkaya, C.',
  'Tam metin bildiri',
  'Uluslararası',
  'International',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Türkiye de Lojistik Ön Lisans Eğitimi Programları Sorunlar ve Çözüm Önerileri',
  'Türkiye de Lojistik Ön Lisans Eğitimi Programları Sorunlar ve Çözüm Önerileri',
  'makale',
  'Özgün Makale',
  'Original Article',
  2014,
  'Eğitim ve Toplum',
  'Eğitim ve Toplum',
  'Çetinkaya, C.',
  'TR DİZİN',
  'Ulusal',
  'National',
  '',
  '',
  false
);


INSERT INTO public.publications (title, title_en, category, type_tag, type_tag_en, year, journal, journal_en, authors, index_pill, scope, scope_en, doi, url, is_featured)
VALUES (
  'Two stage vehicle routing problem with arc time windows a mixed integer programming formulation and a heuristic approach',
  'Two stage vehicle routing problem with arc time windows a mixed integer programming formulation and a heuristic approach',
  'makale',
  'Özgün Makale',
  'Original Article',
  2013,
  'EJOR',
  'EJOR',
  'Çetinkaya, C., Karaoğlan, İ., Gökçen, H.',
  'SCI',
  'Uluslararası',
  'International',
  '',
  '',
  false
);
