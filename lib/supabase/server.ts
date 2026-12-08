import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database, Publication, CourseWithMaterials, Article } from '@/types/database.types';

export function createClient() {
  const cookieStore = cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

  return createServerClient<Database>(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch (error) {
            // Handled during Server Component rendering
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch (error) {
            // Handled during Server Component rendering
          }
        },
      },
    }
  );
}

// ==============================================================
// VERİ ÇEKME YARDIMCILARI (SERVER COMPONENTLER İÇİN)
// ==============================================================

// 1. Öne Çıkan Yayınları Getir
export async function getFeaturedPublications(limit: number = 3): Promise<Publication[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('publications')
    .select('*')
    .order('year', { ascending: false })
    .limit(limit);

  if (error || !data || data.length === 0) {
    // Statik Fallback
    return [
      {
        id: 'pub_1',
        title: 'A Novel Multi-Criteria Decision Framework for Sustainable Green Port Site Selection: The Mediterranean Corridor Case',
        title_en: 'A Novel Multi-Criteria Decision Framework for Sustainable Green Port Site Selection: The Mediterranean Corridor Case',
        category: 'makale',
        type_tag: 'Özgün Makale',
        type_tag_en: 'Original Article',
        year: 2026,
        journal: 'Expert Systems with Applications',
        journal_en: 'Expert Systems with Applications',
        authors: 'Çetinkaya, C., Demir, M., Özceylan, E.',
        index_pill: 'SCI-Expanded (Q1)',
        scope: 'Uluslararası',
        scope_en: 'International',
        doi: '10.1016/j.eswa.2026.123456',
        url: 'https://doi.org/10.1016/j.eswa.2026.123456',
        is_featured: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'pub_2',
        title: 'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
        title_en: 'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
        category: 'makale',
        type_tag: 'Özgün Makale',
        type_tag_en: 'Original Article',
        year: 2026,
        journal: 'Journal of Turkish Operations Management',
        journal_en: 'Journal of Turkish Operations Management',
        authors: 'Bulur, M., Özceylan, E., Çetinkaya, C.',
        index_pill: 'TR DİZİN',
        scope: 'Ulusal',
        scope_en: 'National',
        doi: null,
        url: null,
        is_featured: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'pub_3',
        title: 'An ERP Based Industry 4.0 Maturity Model Proposal',
        title_en: 'An ERP Based Industry 4.0 Maturity Model Proposal',
        category: 'makale',
        type_tag: 'Özgün Makale',
        type_tag_en: 'Original Article',
        year: 2024,
        journal: 'Çukurova Üniversitesi Mühendislik Fakültesi Dergisi',
        journal_en: 'Çukurova University Journal of Faculty of Engineering',
        authors: 'Elibal, K., Özceylan, E., Çetinkaya, C.',
        index_pill: 'TR DİZİN',
        scope: 'Ulusal',
        scope_en: 'National',
        doi: null,
        url: null,
        is_featured: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }

  return data;
}

// 2. Aktif Dersleri ve Materyallerini Getir
export async function getActiveCourses(): Promise<CourseWithMaterials[]> {
  const supabase = createClient();
  const { data: courses, error } = await supabase
    .from('courses')
    .select(`
      *,
      materials:course_materials(*)
    `)
    .eq('is_active', true)
    .order('code', { ascending: true });

  if (error || !courses || courses.length === 0) {
    // Statik Fallback
    return [
      {
        id: 'c_1',
        code: 'YBS 301',
        title: 'Karar Destek Sistemleri',
        title_en: 'Decision Support Systems',
        level: 'lisans',
        department: 'Yönetim Bilişim Sistemleri',
        semester: 'Güz',
        ects: 6,
        weekly_hours: '3+0',
        description: 'Çok kriterli karar verme (AHP, TOPSIS, PROMETHEE) algoritmaları ve Python optimizasyon modelleri.',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        materials: [
          {
            id: 'm_1',
            course_id: 'c_1',
            title: 'Hafta 1-4: Karar Verme Süreci ve AHP Analitiği',
            title_en: 'Weeks 1-4: Decision Process and AHP Analytics',
            week_number: 1,
            file_type: 'pdf',
            google_drive_link: 'https://drive.google.com/file/d/cihancetinkaya-ybs301/view',
            is_locked: false,
            download_count: 142,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ],
      },
      {
        id: 'c_2',
        code: 'YBS 412',
        title: 'Tedarik Zinciri ve Lojistik Bilişimi',
        title_en: 'Supply Chain and Logistics Information Systems',
        level: 'lisans',
        department: 'Yönetim Bilişim Sistemleri',
        semester: 'Bahar',
        ects: 6,
        weekly_hours: '3+0',
        description: 'ERP entegrasyonu, WMS/TMS mimarisi ve yeşil tedarik zinciri optimizasyonu.',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        materials: [],
      },
    ];
  }

  return courses as CourseWithMaterials[];
}

// 3. Son Düşünce Yazılarını Getir
export async function getPublishedArticles(limit: number = 3): Promise<Article[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .order('publish_date', { ascending: false })
    .limit(limit);

  if (error || !data || data.length === 0) {
    // Statik Fallback
    return [
      {
        id: 'art_1',
        slug: 'endustri-4-ve-karar-destek-sistemleri',
        slug_en: 'industry-4-and-decision-support-systems',
        title: 'Endüstri 4.0 ve Dijital Dönüşümde Karar Destek Sistemleri',
        title_en: 'Industry 4.0 and Decision Support Systems in Digital Transformation',
        category: 'Endüstri & İnovasyon',
        category_en: 'Industry & Innovation',
        excerpt: 'Sanayi kuruluşlarının dijital olgunluk seviyeleri, veri analitiği ve optimizasyon algoritmalarının stratejik yönetimdeki rolü.',
        excerpt_en: 'Industrial digital maturity levels, data analytics and the role of optimization algorithms in executive decision making.',
        content_html: '<p>Dijital dönüşüm sanayinin analitik omurgasıdır.</p>',
        content_html_en: '<p>Digital transformation is the analytical backbone of modern industry.</p>',
        image_url: '/assets/img/endustri-4.0-sanayi-devrimi_1.webp',
        read_time: '5 dk okuma',
        read_time_en: '5 min read',
        tags: ['Endüstri 4.0', 'Karar Destek', 'Optimizasyon'],
        tags_en: ['Industry 4.0', 'Decision Support', 'Optimization'],
        status: 'published',
        is_featured: true,
        views: 682,
        publish_date: '2026-02-15',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'art_2',
        slug: 'egitimde-etkili-blogging-stratejileri',
        slug_en: 'effective-blogging-strategies-in-higher-education',
        title: 'Eğitimde Etkili Blogging Stratejileri',
        title_en: 'Effective Blogging Strategies in Higher Education',
        category: 'Dijital Eğitim',
        category_en: 'Digital Education',
        excerpt: 'Geleneksel amfi derslerinin dijital içerik kanallarıyla desteklenmesi, öğrencilerin eleştirel düşünme motivasyonunu yükseltmektedir.',
        excerpt_en: 'Supplementing traditional lecture halls with digital content channels boosts students critical thinking motivation.',
        content_html: '<p>Akademik blog yazmak öğrenme sürecini zenginleştirir.</p>',
        content_html_en: '<p>Academic blogging enriches the learning journey.</p>',
        image_url: '/assets/img/note-taking-reading.webp',
        read_time: '4 dk okuma',
        read_time_en: '4 min read',
        tags: ['Dijital Eğitim', 'Pedagoji'],
        tags_en: ['Digital Education', 'Pedagogy'],
        status: 'published',
        is_featured: true,
        views: 412,
        publish_date: '2026-02-02',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'art_3',
        slug: 'online-egitimde-blog-yazmanin-faydalari',
        slug_en: 'benefits-of-academic-blogging-in-online-education',
        title: 'Online Eğitimde Blog Yazmanın Faydaları',
        title_en: 'Benefits of Academic Blogging in Online Education',
        category: 'Öğrenme Analitiği',
        category_en: 'Learning Analytics',
        excerpt: 'Uzaktan eğitim süreçlerinde vaka analizleri, öğrenciyi tek yönlü bilgi alıcısı olmaktan çıkarıp aktif fikir üreten araştırmacıya dönüştürür.',
        excerpt_en: 'In distance learning, case studies transform students from passive receivers into active thought creators.',
        content_html: '<p>Blog yazarlığı bilişsel kavrayışı derinleştirir.</p>',
        content_html_en: '<p>Blogging deepens cognitive comprehension.</p>',
        image_url: '/assets/img/e-learning.webp',
        read_time: '4 dk okuma',
        read_time_en: '4 min read',
        tags: ['Öğrenme Analitiği', 'Uzaktan Eğitim'],
        tags_en: ['Learning Analytics', 'Distance Learning'],
        status: 'published',
        is_featured: false,
        views: 298,
        publish_date: '2026-02-02',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }

  return data;
}

