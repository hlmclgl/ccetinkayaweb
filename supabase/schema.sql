-- ==============================================================
-- Prof. Dr. Cihan Çetinkaya Web Portalı - Supabase SQL Şeması
-- Vercel & Supabase & Resend Mimarisi
-- ==============================================================

-- 1. TABLOLARIN OLUŞTURULMASI

-- 1.1 Akademik Yayınlar (Publications)
CREATE TABLE IF NOT EXISTS public.publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  title_en TEXT,
  category TEXT NOT NULL CHECK (category IN ('makale', 'bildiri', 'kitap')),
  type_tag TEXT NOT NULL DEFAULT 'Özgün Makale',
  type_tag_en TEXT DEFAULT 'Original Article',
  year INTEGER NOT NULL,
  journal TEXT NOT NULL,
  journal_en TEXT,
  authors TEXT NOT NULL,
  index_pill TEXT, -- SCI-Expanded, TR DİZİN, Scopus, vb.
  scope TEXT NOT NULL DEFAULT 'Uluslararası' CHECK (scope IN ('Uluslararası', 'Ulusal')),
  scope_en TEXT DEFAULT 'International',
  doi TEXT,
  url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 1.2 Dersler (Courses)
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  title_en TEXT,
  level TEXT NOT NULL CHECK (level IN ('lisans', 'yuksek-lisans', 'doktora')),
  department TEXT NOT NULL DEFAULT 'Yönetim Bilişim Sistemleri',
  semester TEXT DEFAULT 'Güz',
  ects INTEGER DEFAULT 6,
  weekly_hours TEXT DEFAULT '3+0',
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 1.3 Ders Materyalleri (Course Materials - Google Drive Linkli)
CREATE TABLE IF NOT EXISTS public.course_materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  title_en TEXT,
  week_number INTEGER,
  file_type TEXT NOT NULL DEFAULT 'pdf' CHECK (file_type IN ('pdf', 'docx', 'xlsx', 'pptx', 'zip', 'link')),
  google_drive_link TEXT NOT NULL, -- Sunucu depolama maliyetini sıfırlayan doğrudan Drive bağlantısı
  is_locked BOOLEAN DEFAULT false,
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 1.4 Düşünce Yazıları & Blog (Articles)
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  slug_en TEXT UNIQUE,
  title TEXT NOT NULL,
  title_en TEXT,
  category TEXT NOT NULL DEFAULT 'Dijital Eğitim',
  category_en TEXT DEFAULT 'Digital Education',
  excerpt TEXT NOT NULL,
  excerpt_en TEXT,
  content_html TEXT NOT NULL,
  content_html_en TEXT,
  image_url TEXT DEFAULT '/assets/img/blog.webp',
  read_time TEXT DEFAULT '4 dk okuma',
  read_time_en TEXT DEFAULT '4 min read',
  tags TEXT[] DEFAULT '{}',
  tags_en TEXT[] DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
  is_featured BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  publish_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 1.5 İletişim Mesajları (Messages)
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  topic TEXT NOT NULL DEFAULT 'genel',
  topic_label TEXT DEFAULT 'Genel İletişim',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'replied', 'archived')),
  admin_notes TEXT,
  reply_subject TEXT,
  reply_body TEXT,
  replied_at TIMESTAMPTZ,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. İNDEKSLER (Performans Optimizasyonu)
CREATE INDEX IF NOT EXISTS idx_publications_year ON public.publications(year DESC);
CREATE INDEX IF NOT EXISTS idx_publications_category ON public.publications(category);
CREATE INDEX IF NOT EXISTS idx_courses_level ON public.courses(level);
CREATE INDEX IF NOT EXISTS idx_course_materials_course_id ON public.course_materials(course_id);
CREATE INDEX IF NOT EXISTS idx_articles_status_publish_date ON public.articles(status, publish_date DESC);
CREATE INDEX IF NOT EXISTS idx_messages_status_created_at ON public.messages(status, created_at DESC);

-- 3. ROW LEVEL SECURITY (RLS) VE GÜVENLİK POLİTİKALARI

ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- 3.1 Publications RLS
CREATE POLICY "Public can view publications"
  ON public.publications FOR SELECT
  USING (true);

CREATE POLICY "Authenticated admins can manage publications"
  ON public.publications FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3.2 Courses RLS
CREATE POLICY "Public can view active courses"
  ON public.courses FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated admins can manage courses"
  ON public.courses FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3.3 Course Materials RLS
CREATE POLICY "Public can view course materials"
  ON public.course_materials FOR SELECT
  USING (true);

CREATE POLICY "Authenticated admins can manage course materials"
  ON public.course_materials FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3.4 Articles RLS
CREATE POLICY "Public can view published articles"
  ON public.articles FOR SELECT
  USING (status = 'published');

CREATE POLICY "Authenticated admins can manage articles"
  ON public.articles FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3.5 Messages RLS (Kritik Güvenlik: Ziyaretçiler sadece INSERT yapabilir, SELECT adminlere özeldir)
CREATE POLICY "Public can submit contact messages"
  ON public.messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can view and manage messages"
  ON public.messages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 4. OTOMATİK UPDATED_AT TETİKLEYİCİSİ (TRIGGER)
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER set_publications_updated_at
BEFORE UPDATE ON public.publications
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER set_courses_updated_at
BEFORE UPDATE ON public.courses
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER set_course_materials_updated_at
BEFORE UPDATE ON public.course_materials
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER set_articles_updated_at
BEFORE UPDATE ON public.articles
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE TRIGGER set_messages_updated_at
BEFORE UPDATE ON public.messages
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

