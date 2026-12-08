import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowLeft, Calendar, Clock, Share2, Tag, BookOpen } from 'lucide-react';
import type { Article } from '@/types/database.types';

export const revalidate = 60;

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = params;
  const supabase = createClient();

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .single();

  // Eğer veritabanında bulunamadıysa varsayılan statik fallback içeriği kontrol et
  const currentArticle: Article = (article || {
    id: 'sample-1',
    slug: slug,
    title: 'Endüstri 4.0 ve Dijital Dönüşümde Karar Destek Sistemleri',
    category: 'Endüstri & İnovasyon',
    excerpt: 'Sanayi kuruluşlarının dijital olgunluk seviyeleri, veri analitiği ve optimizasyon algoritmalarının rolü.',
    content_html: `
      <p class="text-lg leading-relaxed text-slate-700 font-serif mb-6">
        Dijital dönüşüm; sadece fabrikalara sensörler takmak veya yeni yazılım lisansları satın almaktan ibaret değildir. Dönüşümün gerçek değeri, sahadan akan büyük verinin stratejik, taktiksel ve operasyonel kararlara dönüştürülebilmesinde saklıdır. Karar Destek Sistemleri (KDS), bu dönüşümün analitik omurgasını oluşturur.
      </p>
      <h2 class="text-2xl font-serif font-bold text-navy-900 mt-8 mb-4">Veri Zenginliği İçinde Karar Yoksulluğu Yaşamamak</h2>
      <p class="leading-relaxed text-slate-700 mb-6">
        Modern işletmeler her saniye terabaytlarca veri üretmektedir. Ancak veriyi doğru algoritmik süzgeçlerden geçirmeden karar vericinin önüne yığmak, analiz felcine (analysis paralysis) yol açar. Çok kriterli karar verme (ÇKKV) metodolojileri —örneğin AHP, TOPSIS ve VIKOR— çelişen hedefler arasında matematiksel olarak rasyonel dengeler kurmayı mümkün kılar.
      </p>
      <h2 class="text-2xl font-serif font-bold text-navy-900 mt-8 mb-4">Üniversite-Sanayi İş Birliğinde Somut Çıktılar</h2>
      <p class="leading-relaxed text-slate-700 mb-6">
        Teorik olarak geliştirilen matematiksel modellerin fabrika sahasındaki ERP, MES ve WMS sistemleriyle entegre edilmesi, teslim sürelerinde %25'e varan kısalmalar ve stok maliyetlerinde belirgin tasarruflar sağlamaktadır. Bu nedenle akademinin sunduğu analitik derinlik ile sanayinin dinamik uygulama sahası el ele yürümelidir.
      </p>
    `,
    image_url: '/assets/img/endustri-4.0-sanayi-devrimi_1.webp',
    read_time: '5 dk okuma',
    tags: ['Endüstri 4.0', 'Karar Destek', 'Bilişim'],
    status: 'published',
    is_featured: true,
    views: 520,
    publish_date: '2026-02-15',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }) as unknown as Article;

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Tüm Blog Yazılarına Dön</span>
        </Link>

        {/* Article Container */}
        <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden p-6 sm:p-12">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4">
            <span className="px-3 py-1 rounded-full font-semibold bg-navy-50 text-navy-900 border border-navy-200/50">
              {currentArticle.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              {new Date(currentArticle.publish_date).toLocaleDateString('tr-TR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              {currentArticle.read_time}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight mb-6">
            {currentArticle.title}
          </h1>

          {/* Lead Excerpt */}
          {currentArticle.excerpt && (
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium pb-8 border-b border-slate-100 mb-8">
              {currentArticle.excerpt}
            </p>
          )}

          {/* Cover Image */}
          {currentArticle.image_url && (
            <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden mb-10 shadow-xs">
              <Image
                src={currentArticle.image_url}
                alt={currentArticle.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* HTML Content Body */}
          <div
            className="prose prose-slate lg:prose-lg max-w-none text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: currentArticle.content_html }}
          />

          {/* Tags Footer */}
          {currentArticle.tags && currentArticle.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-slate-400" />
              {currentArticle.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

