'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import {
  GraduationCap,
  Plus,
  FolderOpen,
  Lock,
  Unlock,
  ExternalLink,
  Edit2,
  Trash2,
  FileSpreadsheet,
  FileText,
  X,
  Loader2,
  Check,
} from 'lucide-react';
import type { CourseWithMaterials, CourseMaterial, Course } from '@/types/database.types';

// Başlangıç Fallback Verisi
const INITIAL_COURSES: CourseWithMaterials[] = [
  {
    id: 'c-1',
    code: 'YBS 301',
    title: 'Karar Destek Sistemleri',
    title_en: 'Decision Support Systems',
    level: 'lisans',
    department: 'Yönetim Bilişim Sistemleri',
    semester: 'Güz',
    ects: 5,
    weekly_hours: '3+0',
    description: 'Çok kriterli karar modelleri (AHP, TOPSIS, VIKOR), veri madenciliği temelleri.',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    materials: [
      {
        id: 'm-1',
        course_id: 'c-1',
        title: 'Haftalık Ders Slaytları & Notlar (Tüm Dönem)',
        title_en: 'Weekly Lecture Slides & Notes',
        file_type: 'pdf',
        google_drive_link: 'https://drive.google.com/file/d/cihancetinkaya-ybs301-slides/view',
        is_locked: false,
        week_number: 1,
        download_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'm-2',
        course_id: 'c-1',
        title: 'Vaka Analizi & Uygulama Veri Setleri (.xlsx / .csv)',
        title_en: 'Case Study & Practice Datasets',
        file_type: 'xlsx',
        google_drive_link: 'https://drive.google.com/file/d/cihancetinkaya-ybs301-datasets/view',
        is_locked: true,
        week_number: 2,
        download_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: 'c-2',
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
    materials: [
      {
        id: 'm-3',
        course_id: 'c-2',
        title: 'Lojistik Ağ Simülasyonu Kodları ve Raporu',
        title_en: 'Logistics Network Simulation Code & Report',
        file_type: 'zip',
        google_drive_link: 'https://drive.google.com/file/d/cihancetinkaya-ybs412-sim/view',
        is_locked: false,
        week_number: 1,
        download_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
  },
];

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<CourseWithMaterials[]>(INITIAL_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<CourseWithMaterials>(INITIAL_COURSES[0]);
  const [loading, setLoading] = useState(false);

  // Material Modal State
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<CourseMaterial | null>(null);
  const [materialForm, setMaterialForm] = useState({
    title: '',
    title_en: '',
    file_type: 'pdf' as CourseMaterial['file_type'],
    google_drive_link: '',
    is_locked: false,
  });

  // Course Modal State
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({
    code: '',
    title: '',
    title_en: '',
    level: 'lisans' as const,
    department: 'Yönetim Bilişim Sistemleri',
    semester: 'Güz',
    ects: 5,
    description: '',
    is_active: true,
  });

  // Supabase'den çek
  const fetchCourses = async () => {
    try {
      const supabase = createClient() as any;
      const { data: cData } = await supabase
        .from('courses')
        .select('*')
        .order('title', { ascending: true });

      const { data: mData } = await supabase
        .from('course_materials')
        .select('*')
        .order('created_at', { ascending: true });

      const coursesList = (cData || []) as Course[];
      const materialsList = (mData || []) as CourseMaterial[];

      if (coursesList.length > 0) {
        const assembled: CourseWithMaterials[] = coursesList.map((course) => ({
          ...course,
          materials: materialsList.filter((m) => m.course_id === course.id),
        }));

        setCourses(assembled);
        setSelectedCourse(assembled[0]);
      }
    } catch (err) {
      console.log('Dersler yüklenirken yerel veriler kullanılıyor:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Materyal Modal Aç
  const openMaterialModal = (mat?: CourseMaterial) => {
    if (mat) {
      setEditingMaterial(mat);
      setMaterialForm({
        title: mat.title,
        title_en: mat.title_en || '',
        file_type: mat.file_type,
        google_drive_link: mat.google_drive_link,
        is_locked: mat.is_locked,
      });
    } else {
      setEditingMaterial(null);
      setMaterialForm({
        title: '',
        title_en: '',
        file_type: 'pdf',
        google_drive_link: '',
        is_locked: false,
      });
    }
    setIsMaterialModalOpen(true);
  };

  // Materyal Kaydet
  const handleSaveMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient() as any;

      if (editingMaterial) {
        // Update
        await supabase
          .from('course_materials')
          .update({
            title: materialForm.title,
            title_en: materialForm.title_en,
            file_type: materialForm.file_type,
            google_drive_link: materialForm.google_drive_link,
            is_locked: materialForm.is_locked,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingMaterial.id);

        const updated = {
          ...editingMaterial,
          ...materialForm,
          updated_at: new Date().toISOString(),
        };

        setCourses((prev) =>
          prev.map((c) =>
            c.id === selectedCourse.id
              ? {
                  ...c,
                  materials: c.materials.map((m) =>
                    m.id === editingMaterial.id ? updated : m
                  ),
                }
              : c
          )
        );
        setSelectedCourse((prev) => ({
          ...prev,
          materials: prev.materials.map((m) =>
            m.id === editingMaterial.id ? updated : m
          ),
        }));
      } else {
        // Insert
        const newId = 'mat-' + Date.now();
        const newMat: CourseMaterial = {
          id: newId,
          course_id: selectedCourse.id,
          title: materialForm.title,
          title_en: materialForm.title_en,
          file_type: materialForm.file_type,
          google_drive_link: materialForm.google_drive_link,
          is_locked: materialForm.is_locked,
          week_number: 1,
          download_count: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        await supabase.from('course_materials').insert({
          course_id: selectedCourse.id,
          title: materialForm.title,
          title_en: materialForm.title_en,
          file_type: materialForm.file_type,
          google_drive_link: materialForm.google_drive_link,
          is_locked: materialForm.is_locked,
        });

        setCourses((prev) =>
          prev.map((c) =>
            c.id === selectedCourse.id
              ? { ...c, materials: [...c.materials, newMat] }
              : c
          )
        );
        setSelectedCourse((prev) => ({
          ...prev,
          materials: [...prev.materials, newMat],
        }));
      }

      setIsMaterialModalOpen(false);
    } catch (err) {
      console.error('Materyal kaydetme hatası:', err);
      setIsMaterialModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  // Materyal Sil
  const handleDeleteMaterial = async (matId: string) => {
    if (!confirm('Bu ders materyalini silmek istediğinize emin misiniz?')) return;

    try {
      const supabase = createClient() as any;
      await supabase.from('course_materials').delete().eq('id', matId);

      setCourses((prev) =>
        prev.map((c) =>
          c.id === selectedCourse.id
            ? { ...c, materials: c.materials.filter((m) => m.id !== matId) }
            : c
        )
      );
      setSelectedCourse((prev) => ({
        ...prev,
        materials: prev.materials.filter((m) => m.id !== matId),
      }));
    } catch (err) {
      console.error('Materyal silme hatası:', err);
    }
  };

  // Ders Ekle
  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient() as any;
      const newId = 'c-' + Date.now();
      const newCourse: CourseWithMaterials = {
        id: newId,
        ...courseForm,
        weekly_hours: '3+0',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        materials: [],
      };

      await supabase.from('courses').insert({
        code: courseForm.code,
        title: courseForm.title,
        title_en: courseForm.title_en,
        level: courseForm.level,
        department: courseForm.department,
        semester: courseForm.semester,
        ects: Number(courseForm.ects),
        description: courseForm.description,
        is_active: courseForm.is_active,
      });

      setCourses((prev) => [newCourse, ...prev]);
      setSelectedCourse(newCourse);
      setIsCourseModalOpen(false);
    } catch (err) {
      console.error('Ders ekleme hatası:', err);
      setIsCourseModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            <GraduationCap className="w-4 h-4 text-navy-900" />
            <span>Eğitim Portalı</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            Dersler &amp; Materyal Yönetimi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Vercel sunucu maliyetini sıfır tutmak için dokümanlar Google Drive bağlantıları ile yönetilir.
          </p>
        </div>

        <button
          onClick={() => setIsCourseModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>Yeni Ders Tanımla</span>
        </button>
      </div>

      {/* Main Grid: Courses List & Materials Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Courses List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-3">
              Mevcut Dersler ({courses.length})
            </span>

            <div className="space-y-2">
              {courses.map((course) => {
                const isSelected = selectedCourse.id === course.id;
                return (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        {course.code && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              isSelected ? 'bg-gold text-navy-900' : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {course.code}
                          </span>
                        )}
                        <span
                          className={`text-xs font-semibold line-clamp-1 ${
                            isSelected ? 'text-white' : 'text-navy-900'
                          }`}
                        >
                          {course.title}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] mt-1 flex items-center gap-2 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <span className="capitalize">{course.level}</span>
                        <span>• {course.semester} Dönemi</span>
                        <span>• {course.materials?.length || 0} Materyal</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Course Materials Detail */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6">
          <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-6">
            <div>
              <div className="flex items-center gap-2">
                {selectedCourse.code && (
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-navy-900 text-gold">
                    {selectedCourse.code}
                  </span>
                )}
                <h2 className="font-serif text-lg font-bold text-navy-900">
                  {selectedCourse.title}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {selectedCourse.department} — {selectedCourse.semester} Dönemi
              </p>
            </div>

            <button
              onClick={() => openMaterialModal()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gold text-navy-900 hover:bg-gold-light transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Materyal Ekle</span>
            </button>
          </div>

          {/* Materials List */}
          <div className="space-y-3">
            {selectedCourse.materials && selectedCourse.materials.length > 0 ? (
              selectedCourse.materials.map((mat) => (
                <div
                  key={mat.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50 flex items-center justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-navy-900 text-white flex items-center justify-center shrink-0">
                      {(mat.file_type as string) === 'xlsx' || (mat.file_type as string) === 'csv' ? (
                        <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <FileText className="w-4 h-4 text-gold" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-navy-900 truncate">
                        {mat.title}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-0.5">
                        <span className="uppercase font-semibold">{mat.file_type}</span>
                        {mat.is_locked ? (
                          <span className="inline-flex items-center gap-1 text-amber-700">
                            <Lock className="w-3 h-3" />
                            <span>Öğrenci Girişi Gerekir</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <Unlock className="w-3 h-3" />
                            <span>Açık Erişim</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={mat.google_drive_link}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-navy-900 hover:text-gold hover:bg-slate-200 rounded-lg transition-colors"
                      title="Google Drive Linkini Aç"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => openMaterialModal(mat)}
                      className="p-1.5 text-slate-600 hover:text-navy-900 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                      title="Düzenle"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteMaterial(mat.id)}
                      className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl">
                <FolderOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">Bu derse ait henüz materyal bulunmuyor.</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Yukarıdaki "Materyal Ekle" butonuna basarak Google Drive bağlantısı ekleyebilirsiniz.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Material Modal */}
      {isMaterialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-serif text-lg font-bold text-navy-900">
                {editingMaterial ? 'Materyali Düzenle' : 'Yeni Ders Materyali Ekle'}
              </h3>
              <button
                onClick={() => setIsMaterialModalOpen(false)}
                className="text-slate-400 hover:text-navy-900 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMaterial} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Materyal Başlığı *
                </label>
                <input
                  type="text"
                  required
                  value={materialForm.title}
                  onChange={(e) => setMaterialForm({ ...materialForm, title: e.target.value })}
                  placeholder="Hafta 1-4: Karar Destek Sistemleri Slaytları"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Google Drive / Bulut Bağlantısı *
                </label>
                <input
                  type="url"
                  required
                  value={materialForm.google_drive_link}
                  onChange={(e) => setMaterialForm({ ...materialForm, google_drive_link: e.target.value })}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Google Drive, Dropbox veya OneDrive üzerinde "Bağlantıya sahip olan herkes görüntüleyebilir" şeklinde ayarlanmalıdır.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Dosya Formatı
                  </label>
                  <select
                    value={materialForm.file_type}
                    onChange={(e) => setMaterialForm({ ...materialForm, file_type: e.target.value as CourseMaterial['file_type'] })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="pdf">PDF Doküman</option>
                    <option value="pptx">PowerPoint (.pptx)</option>
                    <option value="xlsx">Excel (.xlsx / .csv)</option>
                    <option value="zip">Arşiv (.zip / .rar)</option>
                  </select>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={materialForm.is_locked}
                      onChange={(e) => setMaterialForm({ ...materialForm, is_locked: e.target.checked })}
                      className="rounded text-navy-900 focus:ring-navy-900 w-4 h-4 cursor-pointer"
                    />
                    <span className="text-xs font-medium text-slate-700">Kilitli (Şifre Korumalı)</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsMaterialModalOpen(false)}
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
                  <span>{editingMaterial ? 'Değişiklikleri Kaydet' : 'Materyali Ekle'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Course Modal */}
      {isCourseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-serif text-lg font-bold text-navy-900">Yeni Ders Tanımla</h3>
              <button
                onClick={() => setIsCourseModalOpen(false)}
                className="text-slate-400 hover:text-navy-900 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Ders Kodu *
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.code}
                    onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                    placeholder="YBS 301"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Dönem *
                  </label>
                  <select
                    value={courseForm.semester}
                    onChange={(e) => setCourseForm({ ...courseForm, semester: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Güz">Güz Dönemi</option>
                    <option value="Bahar">Bahar Dönemi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Ders Başlığı *
                </label>
                <input
                  type="text"
                  required
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  placeholder="Karar Destek Sistemleri"
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Bölüm / Program
                </label>
                <input
                  type="text"
                  value={courseForm.department}
                  onChange={(e) => setCourseForm({ ...courseForm, department: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCourseModalOpen(false)}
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
                  <span>Dersi Oluştur</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
