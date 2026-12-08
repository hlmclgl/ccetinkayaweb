'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Building2,
  Phone,
  User,
  Search,
  Filter,
  X,
  Loader2,
  CornerUpLeft,
  Check,
} from 'lucide-react';
export interface Message {
  id: string;
  name?: string;
  full_name: string;
  email: string;
  phone?: string | null;
  organization?: string | null;
  institution?: string | null;
  topic: string;
  topic_label?: string | null;
  message: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  admin_notes?: string | null;
  reply_subject?: string | null;
  reply_body?: string | null;
  replied_at?: string | null;
  created_at: string;
  updated_at?: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    full_name: 'Ahmet Yılmaz',
    email: 'ahmet.yilmaz@temsa.com',
    phone: '0532 111 22 33',
    institution: 'TEMSA Ulaşım Çözümleri',
    topic: 'tedarik',
    message: 'Tedarik zinciri rota optimizasyonu konusunda ortak bir üniversite-sanayi projesi yürütmek istiyoruz. Müsait bir zamanınızda ön görüşme gerçekleştirebilir miyiz?',
    status: 'unread',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'msg-2',
    full_name: 'Dr. Selin Kaya',
    email: 'selin.kaya@cu.edu.tr',
    institution: 'Çukurova Üniversitesi',
    topic: 'akademik',
    message: 'TÜBİTAK 1001 projesinde çok kriterli karar verme metodolojisi araştırmacı kadrosu daveti için sizinle görüşmek arzusundayız.',
    status: 'read',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'msg-3',
    full_name: 'Mehmet Demir',
    email: 'mdemir@morven.com.tr',
    phone: '0544 999 88 77',
    institution: 'Morven Giyim',
    topic: 'powerbi',
    message: 'Üst yönetim kadromuz için Power BI ile Karar Destek Sistemleri 2 günlük yönetici eğitimi planlaması hakkında teklif rica ediyoruz.',
    status: 'replied',
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  },
];

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read' | 'replied'>('all');
  const [search, setSearch] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  // Reply Modal State
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [replySubject, setReplySubject] = useState('');
  const [replyBody, setReplyBody] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [replyStatus, setReplyStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [replyError, setReplyError] = useState('');

  // Veritabanından mesajları çek
  const fetchMessages = async () => {
    try {
      const supabase = createClient() as any;
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setMessages(data as Message[]);
      }
    } catch (err) {
      console.log('Mesajlar yüklenirken yerel veriler kullanılıyor:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Mesaj Detayı Aç & Okundu İşaretle
  const handleOpenMessage = async (msg: Message) => {
    setSelectedMessage(msg);

    if (msg.status === 'unread') {
      try {
        const supabase = createClient() as any;
        await supabase
          .from('messages')
          .update({ status: 'read', updated_at: new Date().toISOString() })
          .eq('id', msg.id);

        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m))
        );
      } catch (err) {
        console.error('Okundu işaretleme hatası:', err);
      }
    }
  };

  // Yanıtla Modalını Aç
  const handleOpenReplyModal = (msg: Message) => {
    setSelectedMessage(msg);
    setReplySubject(`Re: Görüşme Talebi - Prof. Dr. Cihan Çetinkaya`);
    setReplyBody(
      `Sayın ${msg.full_name},\n\nİlettiğiniz görüşme talebi tarafıma ulaşmıştır.\n\nİlginiz için teşekkür eder, iyi çalışmalar dilerim.\n\nProf. Dr. Cihan Çetinkaya\nAdana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi\nBilişim Teknolojileri Anabilim Dalı Başkanı\nhttps://www.cihancetinkaya.org`
    );
    setReplyStatus('idle');
    setReplyError('');
    setIsReplyModalOpen(true);
  };

  // Resend API üzerinden E-Posta Gönder
  const handleSendEmailReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage) return;

    setSendingEmail(true);
    setReplyStatus('idle');
    setReplyError('');

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: selectedMessage.email,
          subject: replySubject,
          text: replyBody,
          messageId: selectedMessage.id,
        }),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.error || 'E-posta gönderimi başarısız oldu.');
      }

      setReplyStatus('success');

      // Yerel durum güncelle
      setMessages((prev) =>
        prev.map((m) =>
          m.id === selectedMessage.id ? { ...m, status: 'replied' } : m
        )
      );
      if (selectedMessage) {
        setSelectedMessage({ ...selectedMessage, status: 'replied' });
      }

      setTimeout(() => {
        setIsReplyModalOpen(false);
      }, 1500);
    } catch (err: unknown) {
      setReplyStatus('error');
      setReplyError(err instanceof Error ? err.message : 'Bağlantı hatası.');
    } finally {
      setSendingEmail(false);
    }
  };

  // Filtreleme
  const filteredMessages = messages.filter((msg) => {
    const matchesStatus =
      statusFilter === 'all' || msg.status === statusFilter;

    const matchesSearch =
      msg.full_name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      (msg.institution && msg.institution.toLowerCase().includes(search.toLowerCase())) ||
      msg.message.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            <Mail className="w-4 h-4 text-navy-900" />
            <span>İletişim Portalı</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            Gelen Talepler &amp; Mesaj Yönetimi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Ziyaretçi formundan gelen danışmanlık taleplerini inceleyin ve Resend API ile doğrudan yanıtlayın.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="İsim, kurum, e-posta veya mesaj içinde ara..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs text-slate-500 font-medium shrink-0">Durum:</span>
          {(['all', 'unread', 'read', 'replied'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer capitalize ${
                statusFilter === st
                  ? 'bg-navy-900 text-white font-semibold'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {st === 'all'
                ? 'Tümü'
                : st === 'unread'
                ? 'Okunmamış'
                : st === 'read'
                ? 'Okundu'
                : 'Yanıtlandı'}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Messages List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Gelen Mesajlar ({filteredMessages.length})
              </span>
            </div>

            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {filteredMessages.length > 0 ? (
                filteredMessages.map((msg) => {
                  const isSelected = selectedMessage?.id === msg.id;
                  return (
                    <button
                      key={msg.id}
                      onClick={() => handleOpenMessage(msg)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-navy-50/80 border-l-4 border-navy-900'
                          : msg.status === 'unread'
                          ? 'bg-amber-50/30 hover:bg-slate-50 font-medium'
                          : 'hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-navy-900 truncate">
                          {msg.full_name}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {new Date(msg.created_at).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {msg.status === 'unread' && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800 uppercase">
                            Yeni
                          </span>
                        )}
                        {msg.status === 'replied' && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                            Yanıtlandı
                          </span>
                        )}
                        {msg.institution && (
                          <span className="text-[11px] text-slate-500 truncate">
                            {msg.institution}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {msg.message}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-slate-500">
                  Filtreye uygun mesaj bulunamadı.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Message Detail & Reply Box */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-serif text-xl font-bold text-navy-900">
                      {selectedMessage.full_name}
                    </h2>
                    {selectedMessage.status === 'replied' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Check className="w-3 h-3" />
                        <span>Yanıtlandı</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-1.5">
                    <span className="flex items-center gap-1 text-navy-900 font-medium">
                      <Mail className="w-3.5 h-3.5" />
                      {selectedMessage.email}
                    </span>
                    {selectedMessage.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" />
                        {selectedMessage.phone}
                      </span>
                    )}
                    {selectedMessage.institution && (
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {selectedMessage.institution}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleOpenReplyModal(selectedMessage)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <CornerUpLeft className="w-4 h-4 text-gold" />
                  <span>Yanıtla</span>
                </button>
              </div>

              {/* Message Topic & Date */}
              <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span>
                  <strong className="text-slate-700">Talep Konusu:</strong> {selectedMessage.topic}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(selectedMessage.created_at).toLocaleString('tr-TR')}
                </span>
              </div>

              {/* Message Content */}
              <div className="prose prose-sm max-w-none text-slate-800 bg-slate-50/50 p-5 rounded-xl border border-slate-200/60 leading-relaxed whitespace-pre-wrap">
                {selectedMessage.message}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-12 text-center">
              <Mail className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="font-serif text-base font-bold text-navy-900">
                Görüntülemek için bir mesaj seçin
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Sol listeden gelen taleplerden birine tıklayarak tüm detayları görebilir ve e-posta ile dönüş yapabilirsiniz.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reply Modal (Resend API) */}
      {isReplyModalOpen && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-navy-900">
                  Mesajı Yanıtla (Resend API)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Gönderen: info@cihancetinkaya.org &rarr; {selectedMessage.email}
                </p>
              </div>
              <button
                onClick={() => setIsReplyModalOpen(false)}
                className="text-slate-400 hover:text-navy-900 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {replyStatus === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-900 text-xs sm:text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>E-posta Resend API üzerinden başarıyla gönderildi.</span>
              </div>
            )}

            {replyStatus === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-900 text-xs sm:text-sm">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{replyError}</span>
              </div>
            )}

            <form onSubmit={handleSendEmailReply} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  E-Posta Konusu *
                </label>
                <input
                  type="text"
                  required
                  value={replySubject}
                  onChange={(e) => setReplySubject(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  Yanıt Metni *
                </label>
                <textarea
                  required
                  rows={8}
                  value={replyBody}
                  onChange={(e) => setReplyBody(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy-900 focus:outline-none font-sans"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  Resend API entegrasyonu ile anlık iletilir.
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsReplyModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={sendingEmail}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white cursor-pointer shadow-xs disabled:opacity-50"
                  >
                    {sendingEmail ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-gold" />
                        <span>Gönderiliyor...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-gold" />
                        <span>E-Postayı Gönder</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

