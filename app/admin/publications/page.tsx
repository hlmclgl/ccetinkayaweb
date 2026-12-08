'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  ExternalLink,
  Star,
  Check,
  X,
  Loader2,
} from 'lucide-react';
import type { Publication } from '@/types/database.types';

// Başlangıç Mock / Fallback verisi (Supabase boşsa veya ilk yüklemede)
const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-init-1',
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
    id: 'pub-init-2',
    title: 'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
    title_en: 'A study to measure the economic effects of COVID-19 on the textile industry: Comparative evidence from Bursa and Gaziantep',
    category: 'makale',
    type_tag: 'Özgün Makale',
    type_tag_en: 'Original Article',
    year: 2026,
    journal: 'Tekstil ve Mühendis',
    journal_en: 'Journal of Textile and Engineer',
    authors: 'Çetinkaya, C., Kaya, S.',
    index_pill: 'Scopus / TR Dizin',
    scope: 'Uluslararası',
    scope_en: 'International',
    doi: '10.7216/1300759920263314101',
    url: 'https://doi.org/10.7216/1300759920263314101',
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function AdminPublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>(INITIAL_PUBLICATIONS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPub, setEditingPub] = useState<Publication | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    title_en: '',
    category: 'makale' as Publication['category'],
    type_tag: 'Özgün Makale',
    year: new Date().getFullYear(),
    journal: '',
    authors: 'Çetinkaya, C.',
    index_pill: 'SCI-Expanded',
    scope: 'Uluslararası' as Publication['scope'],
    doi: '',
    url: '',
    is_featured: false,
  });

  // Verileri Supabase'den çek
  const fetchPublications = async () => {
    try {
      const supabase = createClient() as any;
      const { data, error } = await supabase
        .from('publications')
        .select('*')
        .order('year', { ascending: false });

      if (data && data.length > 0) {
        setPublications(data as Publication[]);
      }
    } catch (err) {
      console.log('Veriler çekilirken yerel liste kullanılıyor:', err);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

  // Modal Aç (Yeni veya Düzenle)
  const openModal = (pub?: Publication) => {
    if (pub) {
      setEditingPub(pub);
      setFormData({
        title: pub.title,
        title_en: pub.title_en || pub.title,
        category: pub.category,
        type_tag: pub.type_tag,
        year: pub.year,
        journal: pub.journal || '',
        authors: pub.authors,
        index_pill: pub.index_pill || '',
        scope: pub.scope,
        doi: pub.doi || '',
        url: pub.url || '',
        is_featured: pub.is_featured || false,
      });
    } else {
      setEditingPub(null);
      setFormData({
        title: '',
        title_en: '',
        category: 'makale',
        type_tag: 'Özgün Makale',
        year: new Date().getFullYear(),
        journal: '',
        authors: 'Çetinkaya, C.',
        index_pill: 'SCI-Expanded (Q1)',
        scope: 'Uluslararası',
        doi: '',
        url: '',
        is_featured: false,
      });
    }
    setIsModalOpen(true);
  };

  // Formu Kaydet (Insert veya Update)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient() as any;

      if (editingPub) {
        // Update
        const { error } = await supabase
          .from('publications')
          .update({
            title: formData.title,
            title_en: formData.title_en || formData.title,
            category: formData.category,
            type_tag: formData.type_tag,
            year: Number(formData.year),
            journal: formData.journal,
            authors: formData.authors,
            index_pill: formData.index_pill,
            scope: formData.scope,
            doi: formData.doi,
            url: formData.url,
            is_featured: formData.is_featured,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingPub.id);

        setPublications((prev) =>
          prev.map((p) =>
            p.id === editingPub.id
              ? {
                  ...p,
                  ...formData,
                  year: Number(formData.year),
                  updated_at: new Date().toISOString(),
                }
              : p
          )
        );
      } else {
        // Insert
        const newId = 'pub-' + Date.now();
        const newRecord: Publication = {
          id: newId,
          ...(formData as any),
          year: Number(formData.year),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const { error } = await supabase.from('publications').insert({
          title: formData.title,
          title_en: formData.title_en || formData.title,
          category: formData.category,
          type_tag: formData.type_tag,
          year: Number(formData.year),
          journal: formData.journal,
          authors: formData.authors,
          index_pill: formData.index_pill,
          scope: formData.scope,
          doi: formData.doi,
          url: formData.url,
          is_featured: formData.is_featured,
        });

        setPublications((prev) => [newRecord, ...prev]);
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error('Kayıt hatası:', err);
      // Yerel güncelleme yap
      setIsModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  // Yayın Sil
  const handleDelete = async (id: string) => {
    if (!confirm('Bu yayını silmek istediğinize emin misiniz?')) return;

    try {
      const supabase = createClient() as any;
      await supabase.from('publications').delete().eq('id', id);
      setPublications((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Silme hatası:', err);
      setPublications((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // Öne Çıkar Toggle
  const toggleFeatured = async (pub: Publication) => {
    const updatedStatus = !pub.is_featured;
    setPublications((prev) =>
      prev.map((p) => (p.id === pub.id ? { ...p, is_featured: updatedStatus } : p))
    );

    try {
      const supabase = createClient() as any;
      await supabase
        .from('publications')
        .update({ is_featured: updatedStatus, updated_at: new Date().toISOString() })
        .eq('id', pub.id);
    } catch (err) {
      console.error('Toggle hatası:', err);
    }
  };

  // Filtreleme
  const filteredPublications = publications.filter((pub) => {
    const matchesSearch =
      pub.title.toLowerCase().includes(search.toLowerCase()) ||
      pub.authors.toLowerCase().includes(search.toLowerCase()) ||
      (pub.journal && pub.journal.toLowerCase().includes(search.toLowerCase())) ||
      String(pub.year).includes(search);

    const matchesCategory =
      categoryFilter === 'all' || pub.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            <FileText className="w-4 h-4 text-navy-900" />
            <span>Akademik Envanter</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            Yayın Yönetimi (100+)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Makale, bildiri ve kitap bölümlerini arayın, düzenleyin veya yeni yayın ekleyin.
          </p>
        </div>

        <button
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>Yeni Yayın Ekle</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Başlık, yazar, dergi veya yıl ile ara..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs text-slate-500 font-medium shrink-0">Kategori:</span>
          {['all', 'makale', 'bildiri', 'kitap'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-navy-900 text-white font-semibold'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'all'
                ? 'Tümü'
                : cat === 'makale'
                ? 'Makaleler'
                : cat === 'bildiri'
                ? 'Bildiriler'
                : 'Kitaplar'}
            </button>
          ))}
        </div>
      </div>

      {/* Publications Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                <th className="py-3.5 px-4">Öne Çıkar</th>
                <th className="py-3.5 px-4">Yıl</th>
                <th className="py-3.5 px-4">Kategori &amp; Tür</th>
                <th className="py-3.5 px-4">Yayın Başlığı &amp; Dergi</th>
                <th className="py-3.5 px-4">İndeks</th>
                <th className="py-3.5 px-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredPublications.map((pub) => (
                <tr key={pub.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleFeatured(pub)}
                      title={pub.is_featured ? 'Öne çıkarıldı (Ana sayfada gösterilir)' : 'Öne çıkar'}
                      className="p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          pub.is_featured ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  </td>

                  <td className="py-3 px-4 font-bold text-navy-900 shrink-0">
                    {pub.year}
                  </td>

                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-1">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-navy-50 text-navy-800 uppercase w-fit">
                        {pub.category}
                      </span>
                      <span className="text-[11px] text-slate-500">{pub.type_tag}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 max-w-md">
                    <p className="font-semibold text-navy-900 leading-snug line-clamp-2">
                      {pub.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {pub.authors} {pub.journal && `— ${pub.journal}`}
                    </p>
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-gold hover:underline mt-0.5"
                      >
                        <span>DOI / Bağlantı</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </td>

                  <td className="py-3 px-4">
                    {pub.index_pill ? (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-emerald-50 text-emerald-800 border border-emerald-200/50">
                        {pub.index_pill}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openModal(pub)}
                        className="p-1.5 text-slate-600 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="Düzenle"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(pub.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h3 className="font-serif text-lg font-bold text-navy-900">
                {editingPub ? 'Yayını Düzenle' : 'Yeni Akademik Yayın Ekle'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-navy-900 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Yayın Başlığı (Türkçe / Orijinal) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Yayın tam başlığı..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  İngilizce Başlık (Opsiyonel)
                </label>
                <textarea
                  rows={2}
                  value={formData.title_en}
                  onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                  placeholder="English title..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Kategori *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Publication['category'] })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="makale">Makale</option>
                    <option value="bildiri">Bildiri</option>
                    <option value="kitap">Kitap / Bölüm</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Yayın Türü *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.type_tag}
                    onChange={(e) => setFormData({ ...formData, type_tag: e.target.value })}
                    placeholder="Özgün Makale / Davetli Bildiri"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Yayın Yılı *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Yazarlar *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.authors}
                    onChange={(e) => setFormData({ ...formData, authors: e.target.value })}
                    placeholder="Çetinkaya, C., Diğer Yazar"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Dergi / Konferans Adı
                  </label>
                  <input
                    type="text"
                    value={formData.journal}
                    onChange={(e) => setFormData({ ...formData, journal: e.target.value })}
                    placeholder="Expert Systems with Applications"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    İndeks Rozeti
                  </label>
                  <input
                    type="text"
                    value={formData.index_pill}
                    onChange={(e) => setFormData({ ...formData, index_pill: e.target.value })}
                    placeholder="SCI-Expanded (Q1) / Scopus"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    DOI / Dış Bağlantı URL
                  </label>
                  <input
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="https://doi.org/10.1016/..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="modal-featured"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="rounded text-navy-900 focus:ring-navy-900 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="modal-featured" className="text-xs font-medium text-slate-700 cursor-pointer">
                  Ana sayfada "Öne Çıkan Yayınlar" vitrininde göster
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin text-gold" />}
                  <span>{editingPub ? 'Değişiklikleri Kaydet' : 'Yayını Ekle'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

