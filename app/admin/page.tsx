'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import {
  FileText,
  GraduationCap,
  Mail,
  FolderOpen,
  ArrowRight,
  Clock,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import type { Message } from './messages/page';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    publicationsCount: 101,
    coursesCount: 11,
    materialsCount: 22,
    unreadMessages: 1,
    totalMessages: 3,
  });

  const [recentMessages, setRecentMessages] = useState<Message[]>([
    {
      id: 'msg-sample-1',
      full_name: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@temsa.com',
      phone: '0532 111 22 33',
      institution: 'TEMSA Ulaşım Çözümleri',
      topic: 'tedarik',
      message: 'Tedarik zinciri rota optimizasyonu konusunda ortak bir üniversite-sanayi projesi yürütmek istiyoruz.',
      status: 'unread',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 'msg-sample-2',
      full_name: 'Dr. Selin Kaya',
      email: 'selin.kaya@cu.edu.tr',
      institution: 'Çukurova Üniversitesi',
      topic: 'akademik',
      message: 'TÜBİTAK 1001 projesinde çok kriterli karar verme metodolojisi araştırmacı kadrosu daveti.',
      status: 'read',
      created_at: new Date(Date.now() - 86400000).toISOString(),
      updated_at: new Date(Date.now() - 86400000).toISOString(),
    },
  ]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchDashboardStats() {
      try {
        const supabase = createClient();
        
        // 1. Yayın sayısı
        const { count: pubCount } = await supabase
          .from('publications')
          .select('*', { count: 'exact', head: true });

        // 2. Ders sayısı
        const { count: cCount } = await supabase
          .from('courses')
          .select('*', { count: 'exact', head: true });

        // 3. Materyal sayısı
        const { count: mCount } = await supabase
          .from('course_materials')
          .select('*', { count: 'exact', head: true });

        // 4. Mesajlar
        const { data: msgs, count: totalMsgs } = await supabase
          .from('messages')
          .select('*', { count: 'exact' })
          .order('created_at', { ascending: false })
          .limit(5);

        const { count: unreadCount } = await supabase
          .from('messages')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'unread');

        if (pubCount !== null && pubCount > 0) {
          setStats({
            publicationsCount: pubCount,
            coursesCount: cCount || 11,
            materialsCount: mCount || 22,
            unreadMessages: unreadCount || 0,
            totalMessages: totalMsgs || 0,
          });
        }

        if (msgs && msgs.length > 0) {
          setRecentMessages(msgs as Message[]);
        }
      } catch (err) {
        console.log('Veriler çekilirken varsayılan değerler korundu:', err);
      }
    }

    fetchDashboardStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Hero */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold/15 text-navy-900 border border-gold/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Next.js 14 + Supabase Canlı Yönetim</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
            Hoş Geldiniz, Prof. Dr. Cihan Çetinkaya
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
            Bu panel üzerinden akademik yayınlarınızı güncelleyebilir, ders materyallerinizin Google Drive bağlantılarını yönetebilir ve web sitesinden gelen talepleri doğrudan yanıtlayabilirsiniz.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white shadow-xs transition-colors shrink-0"
        >
          <span>Canlı Siteyi Gör</span>
          <ExternalLink className="w-3.5 h-3.5 text-gold" />
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Yayınlar
            </span>
            <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-navy-900">
            {stats.publicationsCount}
          </div>
          <p className="text-xs text-slate-600 mt-1">Makale, bildiri &amp; kitaplar</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Aktif Dersler
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-navy-900">
            {stats.coursesCount}
          </div>
          <p className="text-xs text-slate-600 mt-1">Lisans &amp; Lisansüstü</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Ders Materyali
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <FolderOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-navy-900">
            {stats.materialsCount}
          </div>
          <p className="text-xs text-slate-600 mt-1">Sıfır maliyetli Google Drive</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Gelen Mesajlar
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif font-bold text-navy-900">
              {stats.unreadMessages}
            </span>
            <span className="text-xs text-amber-700 font-semibold">Okunmamış</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">Toplam {stats.totalMessages} talep</p>
        </div>
      </div>

      {/* Quick Action Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/publications"
          className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:border-gold hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-navy-900 mb-1">
              Yayın Yönetimi
            </h3>
            <p className="text-xs text-slate-600">
              100’ün üzerinde akademik makale, bildiri ve kitap bölümünü filtreleyin, yeni yayın ekleyin veya bilgileri düzenleyin.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-navy-900 group-hover:text-gold transition-colors">
            <span>Yayınları Yönet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/admin/courses"
          className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:border-gold hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-navy-900 mb-1">
              Dersler &amp; Materyaller
            </h3>
            <p className="text-xs text-slate-600">
              Dönemlik dersleri açın/kapatın; sunucu maliyeti olmadan Google Drive bağlantıları ile slayt ve vaka setleri paylaşın.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-navy-900 group-hover:text-gold transition-colors">
            <span>Dersleri Yönet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/admin/messages"
          className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:border-gold hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-navy-900 mb-1">
              Gelen Mesajlar &amp; Yanıtla
            </h3>
            <p className="text-xs text-slate-600">
              Danışmanlık ve eğitim taleplerini görüntüleyin; Resend API ile info@cihancetinkaya.org üzerinden doğrudan yanıtlayın.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-navy-900 group-hover:text-gold transition-colors">
            <span>Mesajları Görüntüle</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Recent Messages Preview */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Son Gelen İletişim Talepleri
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Ziyaretçilerin web sitesi formundan ilettiği danışmanlık ve proje talepleri
            </p>
          </div>
          <Link
            href="/admin/messages"
            className="text-xs font-semibold text-navy-900 hover:text-gold transition-colors"
          >
            Tümünü Gör
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {recentMessages.map((msg) => (
            <div key={msg.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-navy-900">{msg.full_name}</span>
                  {msg.status === 'unread' ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-amber-100 text-amber-800 uppercase tracking-wider">
                      Yeni
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-slate-100 text-slate-600 uppercase tracking-wider">
                      Okundu
                    </span>
                  )}
                  {msg.institution && (
                    <span className="text-xs text-slate-600">({msg.institution})</span>
                  )}
                </div>
                <p className="text-xs text-slate-600 line-clamp-1">{msg.message}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-600">
                  <span>{msg.email}</span>
                  {msg.phone && <span>• {msg.phone}</span>}
                </div>
              </div>

              <Link
                href="/admin/messages"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-navy-50 text-navy-900 hover:bg-navy-900 hover:text-white transition-colors shrink-0 self-start sm:self-center"
              >
                <span>İncele &amp; Yanıtla</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

