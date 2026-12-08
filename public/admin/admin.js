/**
 * Prof. Dr. Cihan Çetinkaya - Yönetim Paneli İstemci Betiği (admin.js)
 * İletişim Talepleri Yönetimi, Filtreleme, Yanıtlama ve Güvenlik
 */

document.addEventListener('DOMContentLoaded', () => {
  let authToken = localStorage.getItem('cc_admin_token') || '';
  let allContacts = [];
  let currentActiveContact = null;
  let activeStatusFilter = 'all';

  // Stage 2: Dersler ve Materyaller State
  let allCourses = [];
  let activeCourseLevel = 'all';
  let courseSearchQuery = '';
  let allMaterialsExpanded = true;

  // Stage 3: Blog ve Düşünce Yazıları State
  let allArticles = [];
  let activeArticleStatus = 'all';
  let activeArticleCategory = 'all';
  let articleSearchQuery = '';

  // Stage 4: Akademik Yayınlar State
  let allPublications = [];
  let activePubCategory = 'all';
  let activePubYear = 'all';
  let activePubScope = 'all';
  let pubSearchQuery = '';
  let pubCurrentPage = 1;
  const PUBS_PER_PAGE = 15;

  // ================= 1. OTURUM KONTROLÜ =================
  async function verifyAuthentication() {
    try {
      const res = await fetch('/api/admin/check-auth', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });

      if (!res.ok) {
        localStorage.removeItem('cc_admin_token');
        localStorage.removeItem('cc_admin_user');
        window.location.href = 'login.html';
        return;
      }

      const data = await res.json();
      if (!data.authenticated) {
        window.location.href = 'login.html';
        return;
      }

      if (data.user && data.user.fullName) {
        const nameEl = document.getElementById('current-user-name');
        if (nameEl) nameEl.textContent = data.user.fullName;
      }

      // Verileri Yükle
      loadDashboardData();
    } catch (err) {
      console.error('Oturum kontrol hatası:', err);
      window.location.href = 'login.html';
    }
  }

  // ================= 2. ÇIKIŞ YAP (LOGOUT) =================
  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (!confirm('Yönetim panelinden çıkış yapmak istediğinize emin misiniz?')) return;
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
        });
      } catch (e) {}

      localStorage.removeItem('cc_admin_token');
      localStorage.removeItem('cc_admin_user');
      window.location.href = 'login.html';
    });
  }

  // ================= 3. VERİLERİ YÜKLE (STATS, CONTACTS, COURSES) =================
  async function loadDashboardData() {
    await Promise.all([
      loadStats(), loadContacts(),
      loadCourseStats(), loadCourses(),
      loadArticleStats(), loadArticles(),
      loadPublicationStats(), loadPublications()
    ]);
  }

  // İstatistikleri Çek
  async function loadStats() {
    try {
      const res = await fetch('/api/admin/stats', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success && data.stats) {
        document.getElementById('stat-total').textContent = data.stats.total || 0;
        document.getElementById('stat-unread').textContent = data.stats.unread || 0;
        document.getElementById('stat-replied').textContent = data.stats.replied || 0;
        document.getElementById('stat-month').textContent = data.stats.thisMonth || 0;

        // Sidebar unread badge
        const badge = document.getElementById('unread-count-badge');
        if (badge) {
          if (data.stats.unread > 0) {
            badge.style.display = 'inline-block';
            badge.textContent = data.stats.unread;
          } else {
            badge.style.display = 'none';
          }
        }
      }
    } catch (err) {
      console.error('Stats error:', err);
    }
  }

  // Talepleri Çek
  async function loadContacts() {
    try {
      const res = await fetch('/api/admin/contacts', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success) {
        allContacts = data.contacts || [];
        renderContactsTable();
      }
    } catch (err) {
      console.error('Contacts error:', err);
      showToast('Talepler yüklenirken bir sorun oluştu.', 'error');
    }
  }

  // ================= 4. TABLO VE FİLTRELEME MOTORU =================
  function renderContactsTable() {
    const tbody = document.getElementById('contacts-table-body');
    const emptyNotice = document.getElementById('table-empty-notice');
    const searchVal = (document.getElementById('contact-search-input').value || '').toLowerCase().trim();
    const topicVal = document.getElementById('contact-topic-filter').value;

    let filtered = allContacts.filter(c => {
      // Durum Filtresi
      if (activeStatusFilter !== 'all' && c.status !== activeStatusFilter) return false;
      // Konu Filtresi
      if (topicVal !== 'all' && c.topic !== topicVal) return false;
      // Arama Metni Filtresi
      if (searchVal) {
        const str = `${c.name} ${c.email} ${c.phone || ''} ${c.organization || ''} ${c.message} ${c.topicLabel || ''}`.toLowerCase();
        if (!str.includes(searchVal)) return false;
      }
      return true;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      emptyNotice.style.display = 'block';
      return;
    }
    emptyNotice.style.display = 'none';

    filtered.forEach(c => {
      const tr = document.createElement('tr');
      if (c.status === 'unread') tr.classList.add('row-unread');

      // Durum Rozeti
      let statusBadge = '';
      if (c.status === 'unread') {
        statusBadge = '<span class="status-badge badge-unread"><i class="fas fa-circle" style="font-size: 6px;"></i> Okunmadı</span>';
      } else if (c.status === 'replied') {
        statusBadge = '<span class="status-badge badge-replied"><i class="fas fa-check"></i> Cevaplandı</span>';
      } else if (c.status === 'read') {
        statusBadge = '<span class="status-badge badge-read">Okundu</span>';
      } else {
        statusBadge = '<span class="status-badge badge-archived">Arşiv</span>';
      }

      // Tarih Formatla
      const dateObj = new Date(c.createdAt);
      const dateFormatted = dateObj.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
      const timeFormatted = dateObj.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

      tr.innerHTML = `
        <td>${statusBadge}</td>
        <td>
          <div class="sender-info-cell">
            <span class="sender-name">${escapeHtml(c.name)}</span>
            <span class="sender-email">${escapeHtml(c.email)}</span>
            ${c.phone ? `<span style="font-size: 0.76rem; color: var(--admin-text-muted);"><i class="fas fa-phone-alt" style="font-size: 9px;"></i> ${escapeHtml(c.phone)}</span>` : ''}
          </div>
        </td>
        <td>
          <span class="sender-org">${escapeHtml(c.organization || '—')}</span>
        </td>
        <td>
          <span class="topic-badge">${escapeHtml(c.topicLabel || c.topic)}</span>
          <div style="font-size: 0.8rem; color: var(--admin-text-muted); margin-top: 4px; max-width: 260px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${escapeHtml(c.message)}
          </div>
        </td>
        <td>
          <div style="font-size: 0.82rem; font-weight: 500; color: var(--admin-text-main);">${dateFormatted}</div>
          <div style="font-size: 0.74rem; color: var(--admin-text-muted);">${timeFormatted}</div>
        </td>
        <td style="text-align: right;">
          <div class="action-buttons-cell" style="justify-content: flex-end;">
            <button type="button" class="btn-table-action btn-open-detail" data-id="${c.id}" title="Talebi İncele & Cevapla">
              <i class="fas fa-envelope-open-text"></i> İncele
            </button>
            <button type="button" class="btn-table-action btn-table-delete" data-id="${c.id}" title="Talebi Sil">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  // Filtre Hapları (Pills)
  const filterPills = document.querySelectorAll('.panel-filter-bar .filter-pill[data-status]');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeStatusFilter = pill.dataset.status;
      renderContactsTable();
    });
  });

  // Arama ve Konu Değişimi
  const searchInput = document.getElementById('contact-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => renderContactsTable());
  }
  const topicFilter = document.getElementById('contact-topic-filter');
  if (topicFilter) {
    topicFilter.addEventListener('change', () => renderContactsTable());
  }

  // Yenile Butonu
  const refreshBtn = document.getElementById('refresh-data-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.querySelector('i').classList.add('fa-spin');
      loadDashboardData().then(() => {
        setTimeout(() => refreshBtn.querySelector('i').classList.remove('fa-spin'), 400);
        showToast('Veriler güncellendi.', 'info');
      });
    });
  }

  // ================= 5. DETAY & YANITLAMA MODALI =================
  const detailModal = document.getElementById('contact-detail-modal');
  const closeDetailBtn = document.getElementById('modal-close-detail');

  // Tablo içi tıklamaları delegasyonla yakala
  document.addEventListener('click', async (e) => {
    // 1. İncele Butonu
    const openBtn = e.target.closest('.btn-open-detail');
    if (openBtn) {
      const contactId = openBtn.dataset.id;
      openContactDetailModal(contactId);
      return;
    }

    // 2. Sil Butonu
    const deleteBtn = e.target.closest('.btn-table-delete');
    if (deleteBtn && !deleteBtn.id) { // Tablo içindeki sil butonu
      const contactId = deleteBtn.dataset.id;
      deleteContact(contactId);
      return;
    }
  });

  // Modalı Aç
  async function openContactDetailModal(contactId) {
    const contact = allContacts.find(c => c.id === contactId);
    if (!contact) return;

    currentActiveContact = contact;

    // Alanları Doldur
    document.getElementById('detail-name').textContent = contact.name;
    const emailLink = document.getElementById('detail-email-link');
    emailLink.textContent = contact.email;
    emailLink.href = 'mailto:' + contact.email;
    document.getElementById('detail-phone').textContent = contact.phone || 'Belirtilmedi';
    document.getElementById('detail-org').textContent = contact.organization || 'Belirtilmedi';
    document.getElementById('detail-topic').textContent = `${contact.topicLabel || contact.topic} (${contact.lang === 'en' ? 'İngilizce' : 'Türkçe'})`;

    const d = new Date(contact.createdAt);
    document.getElementById('detail-date').textContent = d.toLocaleString('tr-TR', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    document.getElementById('detail-message').textContent = contact.message;
    document.getElementById('detail-admin-notes').value = contact.notes || '';

    // Önceki Cevap Geçmişi
    const repliedHistoryBox = document.getElementById('detail-replied-history');
    if (contact.reply && contact.reply.message) {
      repliedHistoryBox.style.display = 'block';
      const repDate = new Date(contact.reply.repliedAt);
      document.getElementById('replied-history-date').textContent = repDate.toLocaleString('tr-TR', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      document.getElementById('replied-history-text').textContent = contact.reply.message;
    } else {
      repliedHistoryBox.style.display = 'none';
    }

    // Yanıt Taslağı Hazırla
    const replySubject = document.getElementById('reply-subject');
    const replyText = document.getElementById('reply-text');
    replySubject.value = `Re: ${contact.topicLabel || contact.topic} - Prof. Dr. Cihan Çetinkaya`;
    replyText.value = '';

    // Durum Değiştir Butonu Metni
    const toggleStatusText = document.getElementById('btn-toggle-status-text');
    if (contact.status === 'read') {
      toggleStatusText.textContent = 'Okunmadı Yap';
    } else {
      toggleStatusText.textContent = 'Okundu Yap';
    }

    // Eğer okunmamışsa otomatik olarak "okundu" yap
    if (contact.status === 'unread') {
      updateContactStatus(contact.id, 'read', false);
    }

    detailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Modalı Kapat
  function closeDetailModal() {
    detailModal.classList.remove('active');
    document.body.style.overflow = '';
    currentActiveContact = null;
  }

  if (closeDetailBtn) {
    closeDetailBtn.addEventListener('click', closeDetailModal);
  }

  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailModal();
  });

  // Hızlı Yanıt Şablonları
  const quickTemplateBtns = document.querySelectorAll('.quick-template-btn');
  quickTemplateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!currentActiveContact) return;
      const type = btn.dataset.template;
      const replyText = document.getElementById('reply-text');
      const senderName = currentActiveContact.name;

      if (type === 'randevu') {
        replyText.value = `Sayın ${senderName},\n\nİletişim talebiniz ve nazik ilginiz için teşekkür ederim. Belirttiğiniz kurumsal danışmanlık / iş birliği konusu ile ilgili olarak uygun bir zamanda online veya makamımda bir ön görüşme gerçekleştirebiliriz.\n\nSizin için haftaya hangi gün ve saatler uygundur?\n\nİyi çalışmalar dilerim,\nProf. Dr. Cihan Çetinkaya\nAdana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi`;
      } else if (type === 'teklif') {
        replyText.value = `Sayın ${senderName},\n\nMesajınız ve projenize ilişkin detaylar tarafımdan incelenmiştir. Talep ettiğiniz uzmanlık alanı (süreç iyileştirme, karar destek ve veri analitiği) kapsamında kurumunuza özel yol haritası ve danışmanlık kapsamını görüşmek üzere planlama yapabiliriz.\n\nDetaylı görüşme için iletişim numaranız üzerinden asistanım veya şahsım geri dönüş sağlayacaktır.\n\nSaygılarımla,\nProf. Dr. Cihan Çetinkaya`;
      } else if (type === 'ogrenci') {
        replyText.value = `Merhaba ${senderName},\n\nMesajını aldım. Ders materyalleri, tez danışmanlığı veya akademik görüşmeler için haftalık öğrenci görüşme saatlerimde (Çarşamba 14:00 - 16:00) bölümdeki ofisimde görüşebiliriz.\n\nBaşarılar dilerim,\nProf. Dr. Cihan Çetinkaya`;
      } else if (type === 'tesekkur') {
        replyText.value = `Sayın ${senderName},\n\nTarafıma iletmiş olduğunuz mesaj için teşekkür ederim. Talebiniz incelemeye alınmış olup gerekli değerlendirmelerin ardından en kısa sürede sizinle tekrar irtibata geçilecektir.\n\nİyi günler dilerim,\nProf. Dr. Cihan Çetinkaya`;
      }
    });
  });

  // ================= 6. CEVAPLA VE KAYDET =================
  const saveReplyBtn = document.getElementById('btn-save-reply');
  if (saveReplyBtn) {
    saveReplyBtn.addEventListener('click', async () => {
      if (!currentActiveContact) return;

      const replySubject = document.getElementById('reply-subject').value.trim();
      const replyMessage = document.getElementById('reply-text').value.trim();
      const adminNotes = document.getElementById('detail-admin-notes').value.trim();

      if (!replyMessage) {
        alert('Lütfen gönderilecek bir cevap metni yazınız.');
        document.getElementById('reply-text').focus();
        return;
      }

      saveReplyBtn.disabled = true;
      saveReplyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kaydediliyor...';

      try {
        const res = await fetch(`/api/admin/contacts/${currentActiveContact.id}/reply`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
          },
          body: JSON.stringify({
            subject: replySubject,
            message: replyMessage,
            notes: adminNotes
          })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast('Cevap başarıyla kaydedildi ve durum "Cevaplandı" olarak güncellendi.', 'success');
          closeDetailModal();
          await loadDashboardData();
        } else {
          showToast(data.error || 'Cevap kaydedilemedi.', 'error');
        }
      } catch (err) {
        showToast('Sunucu hatası oluştu.', 'error');
      } finally {
        saveReplyBtn.disabled = false;
        saveReplyBtn.innerHTML = '<i class="fas fa-check"></i> <span>Cevapla &amp; Kaydet</span>';
      }
    });
  }

  // E-Posta İstemcisiyle Yanıtla (mailto:)
  const replyMailtoBtn = document.getElementById('btn-reply-mailto');
  if (replyMailtoBtn) {
    replyMailtoBtn.addEventListener('click', () => {
      if (!currentActiveContact) return;
      const to = currentActiveContact.email;
      const subject = encodeURIComponent(document.getElementById('reply-subject').value || `Re: ${currentActiveContact.topicLabel}`);
      const body = encodeURIComponent(document.getElementById('reply-text').value || `Sayın ${currentActiveContact.name},\n\n`);

      const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;
      window.open(mailtoUrl, '_blank');

      // Durumu "Cevaplandı" olarak güncelleme teklif et
      setTimeout(() => {
        if (confirm('E-posta istemciniz açıldı. Bu talebin durumunu "Cevaplandı" olarak işaretlemek ister misiniz?')) {
          updateContactStatus(currentActiveContact.id, 'replied', true);
        }
      }, 1000);
    });
  }

  // Durumu Değiştir Butonu (Okundu / Okunmadı)
  const toggleStatusBtn = document.getElementById('btn-toggle-status');
  if (toggleStatusBtn) {
    toggleStatusBtn.addEventListener('click', () => {
      if (!currentActiveContact) return;
      const nextStatus = currentActiveContact.status === 'read' ? 'unread' : 'read';
      const notes = document.getElementById('detail-admin-notes').value.trim();
      updateContactStatus(currentActiveContact.id, nextStatus, true, notes);
    });
  }

  // Sil Butonu (Modal İçi)
  const deleteModalBtn = document.getElementById('btn-delete-contact');
  if (deleteModalBtn) {
    deleteModalBtn.addEventListener('click', () => {
      if (!currentActiveContact) return;
      deleteContact(currentActiveContact.id);
    });
  }

  // Durum Güncelleme İstek Fonksiyonu
  async function updateContactStatus(contactId, newStatus, refreshUi = true, notes = undefined) {
    try {
      const payload = { status: newStatus };
      if (notes !== undefined) payload.notes = notes;

      const res = await fetch(`/api/admin/contacts/${contactId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        if (refreshUi) {
          showToast(`Durum güncellendi: ${newStatus === 'read' ? 'Okundu' : newStatus === 'unread' ? 'Okunmadı' : 'Cevaplandı'}`, 'info');
          closeDetailModal();
          await loadDashboardData();
        } else {
          // Sessiz güncelleme (arka planda liste durumunu senkronize et)
          const item = allContacts.find(c => c.id === contactId);
          if (item) item.status = newStatus;
          loadStats();
        }
      }
    } catch (e) {
      console.error('Update status error:', e);
    }
  }

  // Talep Silme İstek Fonksiyonu
  async function deleteContact(contactId) {
    const item = allContacts.find(c => c.id === contactId);
    const name = item ? item.name : 'Bu talebi';
    if (!confirm(`"${name}" adlı kişiden gelen iletişim kaydını kalıcı olarak silmek istediğinize emin misiniz?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/contacts/${contactId}`, {
        method: 'DELETE',
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });

      if (res.ok) {
        showToast('İletişim talebi başarıyla silindi.', 'success');
        if (currentActiveContact && currentActiveContact.id === contactId) {
          closeDetailModal();
        }
        await loadDashboardData();
      } else {
        showToast('Kayıt silinemedi.', 'error');
      }
    } catch (err) {
      showToast('Kayıt silinirken sunucu hatası oluştu.', 'error');
    }
  }

  // ================= 7. ŞİFRE DEĞİŞTİRME MODALI =================
  const settingsModal = document.getElementById('settings-modal');
  const openSettingsBtn = document.getElementById('open-settings-modal-btn');
  const closeSettingsBtn = document.getElementById('modal-close-settings');
  const cancelSettingsBtn = document.getElementById('btn-cancel-settings');
  const changePwdForm = document.getElementById('change-password-form');
  const changePwdAlert = document.getElementById('change-pwd-alert');
  const submitPwdBtn = document.getElementById('btn-submit-pwd');

  function openSettings() {
    changePwdAlert.style.display = 'none';
    changePwdForm.reset();
    settingsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSettings() {
    settingsModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openSettingsBtn) openSettingsBtn.addEventListener('click', openSettings);
  if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeSettings);
  if (cancelSettingsBtn) cancelSettingsBtn.addEventListener('click', closeSettings);
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettings();
  });

  if (changePwdForm) {
    changePwdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      changePwdAlert.style.display = 'none';

      const currentPassword = document.getElementById('current-password').value;
      const newPassword = document.getElementById('new-password').value;
      const newPasswordConfirm = document.getElementById('new-password-confirm').value;

      if (newPassword !== newPasswordConfirm) {
        changePwdAlert.style.display = 'block';
        changePwdAlert.textContent = 'Yeni şifreler birbiriyle uyuşmuyor.';
        return;
      }

      submitPwdBtn.disabled = true;
      submitPwdBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Güncelleniyor...';

      try {
        const res = await fetch('/api/admin/change-password', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
          },
          body: JSON.stringify({ currentPassword, newPassword })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast('Güvenlik şifreniz başarıyla değiştirildi.', 'success');
          closeSettings();
        } else {
          changePwdAlert.style.display = 'block';
          changePwdAlert.textContent = data.error || 'Şifre güncellenemedi.';
        }
      } catch (err) {
        changePwdAlert.style.display = 'block';
        changePwdAlert.textContent = 'Sunucuya bağlanırken hata oluştu.';
      } finally {
        submitPwdBtn.disabled = false;
        submitPwdBtn.innerHTML = '<i class="fas fa-save"></i> <span>Şifreyi Güncelle</span>';
      }
    });
  }

  // ================= 7. DERSLER VE MATERYALLER YÖNETİMİ (STAGE 2) =================

  // 7.1 Ders İstatistikleri
  async function loadCourseStats() {
    try {
      const res = await fetch('/api/admin/courses/stats', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.success && data.stats) {
        const s = data.stats;
        const totalEl = document.getElementById('stat-course-total');
        const lisansEl = document.getElementById('stat-course-lisans');
        const gradEl = document.getElementById('stat-course-grad');
        const matsEl = document.getElementById('stat-course-materials');
        const badgeEl = document.getElementById('courses-count-badge');

        if (totalEl) totalEl.textContent = s.totalCourses || 0;
        if (lisansEl) lisansEl.textContent = s.lisansCount || 0;
        if (gradEl) gradEl.textContent = (s.yuksekLisansCount || 0) + (s.doktoraCount || 0);
        if (matsEl) matsEl.textContent = s.totalMaterials || 0;
        if (badgeEl) badgeEl.textContent = s.totalCourses || 0;
      }
    } catch (err) {
      console.error('Course stats error:', err);
    }
  }

  // 7.2 Dersleri Yükle
  async function loadCourses() {
    try {
      const res = await fetch('/api/admin/courses', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.success) {
        allCourses = data.courses || [];
        renderCoursesList();
        populateCourseSelect();
      }
    } catch (err) {
      console.error('Courses load error:', err);
      showToast('Dersler yüklenirken hata oluştu.', 'error');
    }
  }

  // Materyal Modalındaki Ders Seçim Kutusunu Doldur
  function populateCourseSelect(selectedId = null) {
    const select = document.getElementById('mf-select-course');
    if (!select) return;
    select.innerHTML = allCourses.map(c => `
      <option value="${escapeHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>
        [${c.level.toUpperCase()}] ${escapeHtml(c.title)}
      </option>
    `).join('');
  }

  // 7.3 Dersler ve Materyalleri Listele
  function renderCoursesList() {
    const listContainer = document.getElementById('courses-admin-list');
    const emptyNotice = document.getElementById('courses-empty-notice');
    if (!listContainer) return;

    let filtered = [...allCourses];

    // Seviye Filtresi
    if (activeCourseLevel !== 'all') {
      filtered = filtered.filter(c => c.level === activeCourseLevel);
    }

    // Arama Filtresi
    if (courseSearchQuery) {
      const q = courseSearchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        (c.title && c.title.toLowerCase().includes(q)) ||
        (c.titleEn && c.titleEn.toLowerCase().includes(q)) ||
        (c.department && c.department.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (Array.isArray(c.materials) && c.materials.some(m => m.title && m.title.toLowerCase().includes(q)))
      );
    }

    if (filtered.length === 0) {
      listContainer.innerHTML = '';
      if (emptyNotice) emptyNotice.style.display = 'block';
      return;
    }

    if (emptyNotice) emptyNotice.style.display = 'none';

    listContainer.innerHTML = filtered.map(course => {
      const levelClass = course.level === 'lisans' ? 'badge-level-lisans' :
                         course.level === 'yuksek-lisans' ? 'badge-level-yuksek-lisans' : 'badge-level-doktora';
      const levelLabel = course.level === 'lisans' ? 'Lisans' :
                         course.level === 'yuksek-lisans' ? 'Yüksek Lisans' : 'Doktora';

      const materials = Array.isArray(course.materials) ? course.materials : [];
      const matCount = materials.length;

      const materialsHtml = materials.length > 0 ? materials.map(m => {
        let iconClass = 'icon-slides';
        let iconFa = 'fa-file-powerpoint';
        if (m.type === 'dataset') { iconClass = 'icon-dataset'; iconFa = 'fa-file-excel'; }
        else if (m.type === 'notes') { iconClass = 'icon-notes'; iconFa = 'fa-file-alt'; }
        else if (m.type === 'syllabus') { iconClass = 'icon-syllabus'; iconFa = 'fa-book-open'; }
        else if (m.type === 'exam') { iconClass = 'icon-exam'; iconFa = 'fa-tasks'; }
        else if (m.type === 'other') { iconClass = 'icon-other'; iconFa = 'fa-file-archive'; }

        const lockBadge = m.isLocked 
          ? `<span class="mat-access-badge mat-access-locked"><i class="fas fa-lock"></i> Korumalı</span>`
          : `<span class="mat-access-badge mat-access-public"><i class="fas fa-unlock"></i> Açık</span>`;

        return `
          <div class="material-item-row" data-course-id="${escapeHtml(course.id)}" data-mat-id="${escapeHtml(m.id)}">
            <div class="mat-item-info">
              <div class="mat-type-icon ${iconClass}">
                <i class="fas ${iconFa}"></i>
              </div>
              <div class="mat-item-title-box">
                <div class="mat-item-title">${escapeHtml(m.title)}</div>
                <div class="mat-item-meta">
                  ${lockBadge}
                  <span><i class="fas fa-hdd"></i> ${escapeHtml(m.fileSize || 'Boyut belirtilmedi')}</span>
                  <span><i class="far fa-calendar-alt"></i> ${escapeHtml(m.updatedAt || '')}</span>
                  <a href="${escapeHtml(m.fileUrl)}" target="_blank" style="color: var(--admin-navy); text-decoration: underline;" title="Dosyayı Gör / İndir">
                    <i class="fas fa-external-link-alt"></i> Dosyayı Aç
                  </a>
                </div>
              </div>
            </div>
            <div class="mat-actions-group">
              <button type="button" class="mat-action-btn btn-edit-mat" data-course-id="${escapeHtml(course.id)}" data-mat-id="${escapeHtml(m.id)}" title="Materyali Düzenle">
                <i class="fas fa-edit"></i> <span>Düzenle</span>
              </button>
              <button type="button" class="mat-action-btn btn-delete-mat" data-course-id="${escapeHtml(course.id)}" data-mat-id="${escapeHtml(m.id)}" title="Materyali Sil">
                <i class="fas fa-trash-alt"></i>
              </button>
            </div>
          </div>
        `;
      }).join('') : `
        <div class="materials-empty-box">
          <i class="fas fa-folder-open" style="font-size: 1.5rem; color: #94a3b8; margin-bottom: 6px; display: block;"></i>
          Bu derse henüz materyal eklenmemiş.
          <div style="margin-top: 8px;">
            <button type="button" class="topbar-btn topbar-btn-primary btn-add-mat" data-course-id="${escapeHtml(course.id)}" style="font-size: 0.78rem; padding: 4px 10px;">
              <i class="fas fa-plus"></i> <span>İlk Materyali Ekle</span>
            </button>
          </div>
        </div>
      `;

      return `
        <article class="course-admin-card" id="card-${escapeHtml(course.id)}" data-course-id="${escapeHtml(course.id)}">
          <div class="course-card-main-header">
            <div class="course-header-left">
              <div class="course-badges-row">
                <span class="badge-level ${levelClass}"><i class="fas fa-graduation-cap"></i> ${levelLabel}</span>
                <span class="badge-lang"><i class="fas fa-globe"></i> ${escapeHtml(course.language || 'İngilizce')}</span>
                <span class="badge-lang"><i class="far fa-clock"></i> ${escapeHtml(course.hours || '3 Saat / Hafta')}</span>
                <span class="badge-lang" style="background-color: #f8fafc;"><i class="fas fa-university"></i> ${escapeHtml(course.university || 'ATÜ')}</span>
              </div>
              <h3 class="course-admin-title">${escapeHtml(course.title)}</h3>
              <div class="course-admin-subtitle">
                <span><strong>EN:</strong> ${escapeHtml(course.titleEn || course.title)}</span>
                <span>•</span>
                <span><i class="fas fa-layer-group"></i> ${escapeHtml(course.department || 'YBS')}</span>
              </div>
            </div>

            <div class="course-header-actions">
              <button type="button" class="topbar-btn topbar-btn-primary btn-add-mat" data-course-id="${escapeHtml(course.id)}" title="Bu derse yeni slayt veya kaynak ekle">
                <i class="fas fa-plus"></i> <span>Materyal Ekle</span>
              </button>
              <button type="button" class="topbar-btn btn-edit-course" data-course-id="${escapeHtml(course.id)}" title="Ders bilgilerini güncelle">
                <i class="fas fa-edit"></i> <span>Düzenle</span>
              </button>
              <button type="button" class="topbar-btn btn-delete-course" data-course-id="${escapeHtml(course.id)}" title="Dersi ve materyallerini sil" style="color: #ef4444;">
                <i class="fas fa-trash-alt"></i>
              </button>
              <button type="button" class="mat-action-btn btn-toggle-mat-panel" data-course-id="${escapeHtml(course.id)}" title="Materyal Listesini Göster/Gizle" style="padding: 7px 10px;">
                <i class="fas ${allMaterialsExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
              </button>
            </div>
          </div>

          ${course.description ? `<div class="course-desc-box">${escapeHtml(course.description)}</div>` : ''}

          <div class="course-materials-container" id="mats-panel-${escapeHtml(course.id)}" style="${allMaterialsExpanded ? 'display: block;' : 'display: none;'}">
            <div class="materials-section-header">
              <span class="materials-section-title">
                <i class="fas fa-folder"></i> Ders Dosyaları &amp; Materyalleri (${matCount} Adet)
              </span>
              ${materials.length > 0 ? `
                <button type="button" class="topbar-btn btn-add-mat" data-course-id="${escapeHtml(course.id)}" style="font-size: 0.76rem; padding: 3px 8px;">
                  <i class="fas fa-plus"></i> <span>Dosya Ekle</span>
                </button>
              ` : ''}
            </div>

            <div class="material-list">
              ${materialsHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Buton Olay Dinleyicilerini Bağla
    attachCourseCardEvents();
  }

  // 7.4 Kart Olay Dinleyicileri
  function attachCourseCardEvents() {
    // Materyal Ekle Butonları
    document.querySelectorAll('.btn-add-mat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        openMaterialModal(courseId);
      });
    });

    // Dersi Düzenle Butonları
    document.querySelectorAll('.btn-edit-course').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        const course = allCourses.find(c => c.id === courseId);
        if (course) openCourseModal(course);
      });
    });

    // Dersi Sil Butonları
    document.querySelectorAll('.btn-delete-course').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        deleteCourse(courseId);
      });
    });

    // Materyal Düzenle Butonları
    document.querySelectorAll('.btn-edit-mat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        const matId = btn.getAttribute('data-mat-id');
        const course = allCourses.find(c => c.id === courseId);
        if (course && Array.isArray(course.materials)) {
          const mat = course.materials.find(m => m.id === matId);
          if (mat) openMaterialModal(courseId, mat);
        }
      });
    });

    // Materyal Sil Butonları
    document.querySelectorAll('.btn-delete-mat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        const matId = btn.getAttribute('data-mat-id');
        deleteMaterial(courseId, matId);
      });
    });

    // Panel Açma/Kapama
    document.querySelectorAll('.btn-toggle-mat-panel').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const courseId = btn.getAttribute('data-course-id');
        const panel = document.getElementById(`mats-panel-${courseId}`);
        const icon = btn.querySelector('i');
        if (panel) {
          if (panel.style.display === 'none') {
            panel.style.display = 'block';
            if (icon) icon.className = 'fas fa-chevron-up';
          } else {
            panel.style.display = 'none';
            if (icon) icon.className = 'fas fa-chevron-down';
          }
        }
      });
    });
  }

  // 7.5 DERS MODALI (EKLE / DÜZENLE)
  const courseModal = document.getElementById('course-modal');
  const courseModalTitle = document.getElementById('course-modal-title');
  const courseForm = document.getElementById('course-form');
  const closeCourseBtn = document.getElementById('modal-close-course');
  const cancelCourseBtn = document.getElementById('btn-cancel-course');
  const courseFormAlert = document.getElementById('course-form-alert');
  const openAddCourseBtn = document.getElementById('btn-open-add-course');

  function openCourseModal(course = null) {
    if (!courseModal) return;
    courseFormAlert.style.display = 'none';
    courseFormAlert.textContent = '';

    if (course) {
      courseModalTitle.textContent = 'Ders Bilgilerini Düzenle';
      document.getElementById('course-form-id').value = course.id || '';
      document.getElementById('cf-title').value = course.title || '';
      document.getElementById('cf-title-en').value = course.titleEn || course.title || '';
      document.getElementById('cf-level').value = course.level || 'lisans';
      document.getElementById('cf-language').value = course.language || 'İngilizce';
      document.getElementById('cf-hours').value = course.hours || '3 Saat / Hafta';
      document.getElementById('cf-department').value = course.department || 'Yönetim Bilişim Sistemleri (YBS)';
      document.getElementById('cf-department-en').value = course.departmentEn || 'Management Information Systems (MIS)';
      document.getElementById('cf-syllabus').value = course.syllabusUrl || '#syllabus';
      document.getElementById('cf-desc').value = course.description || '';
      document.getElementById('cf-desc-en').value = course.descriptionEn || '';
    } else {
      courseModalTitle.textContent = 'Yeni Ders Ekle';
      courseForm.reset();
      document.getElementById('course-form-id').value = '';
      document.getElementById('cf-level').value = 'lisans';
      document.getElementById('cf-language').value = 'İngilizce';
      document.getElementById('cf-hours').value = '3 Saat / Hafta';
      document.getElementById('cf-department').value = 'Yönetim Bilişim Sistemleri (YBS)';
      document.getElementById('cf-department-en').value = 'Management Information Systems (MIS)';
      document.getElementById('cf-syllabus').value = '#syllabus';
    }

    courseModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCourseModal() {
    if (courseModal) {
      courseModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (openAddCourseBtn) openAddCourseBtn.addEventListener('click', () => openCourseModal());
  if (closeCourseBtn) closeCourseBtn.addEventListener('click', closeCourseModal);
  if (cancelCourseBtn) cancelCourseBtn.addEventListener('click', closeCourseModal);
  if (courseModal) {
    courseModal.addEventListener('click', (e) => {
      if (e.target === courseModal) closeCourseModal();
    });
  }

  if (courseForm) {
    courseForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      courseFormAlert.style.display = 'none';

      const courseId = document.getElementById('course-form-id').value;
      const title = document.getElementById('cf-title').value.trim();
      const titleEn = document.getElementById('cf-title-en').value.trim();
      const level = document.getElementById('cf-level').value;
      const language = document.getElementById('cf-language').value;
      const hours = document.getElementById('cf-hours').value.trim();
      const department = document.getElementById('cf-department').value.trim();
      const departmentEn = document.getElementById('cf-department-en').value.trim();
      const syllabusUrl = document.getElementById('cf-syllabus').value.trim();
      const description = document.getElementById('cf-desc').value.trim();
      const descriptionEn = document.getElementById('cf-desc-en').value.trim();

      const payload = {
        title,
        titleEn,
        level,
        language,
        hours,
        hoursEn: hours.replace('Saat / Hafta', 'Hours / Week'),
        department,
        departmentEn,
        syllabusUrl,
        description,
        descriptionEn
      };

      const saveBtn = document.getElementById('btn-save-course');
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kaydediliyor...';

      try {
        const url = courseId ? `/api/admin/courses/${courseId}` : '/api/admin/courses';
        const method = courseId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast(data.message || 'Ders başarıyla kaydedildi.', 'success');
          closeCourseModal();
          await Promise.all([loadCourseStats(), loadCourses()]);
        } else {
          courseFormAlert.style.display = 'block';
          courseFormAlert.textContent = data.error || 'Ders kaydedilemedi.';
        }
      } catch (err) {
        courseFormAlert.style.display = 'block';
        courseFormAlert.textContent = 'Sunucuya bağlanırken hata meydana geldi.';
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Dersi Kaydet</span>';
      }
    });
  }

  // Dersi Sil
  async function deleteCourse(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    const title = course ? course.title : 'Bu ders';
    if (!confirm(`"${title}" adlı dersi ve bu derse ait tüm materyalleri kalıcı olarak silmek istediğinize emin misiniz?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/courses/${courseId}`, {
        method: 'DELETE',
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Ders ve materyalleri başarıyla silindi.', 'success');
        await Promise.all([loadCourseStats(), loadCourses()]);
      } else {
        showToast(data.error || 'Ders silinemedi.', 'error');
      }
    } catch (err) {
      showToast('Ders silinirken sunucu hatası oluştu.', 'error');
    }
  }

  // 7.6 MATERYAL MODALI (EKLE / DÜZENLE)
  const materialModal = document.getElementById('material-modal');
  const materialModalTitle = document.getElementById('material-modal-title');
  const materialForm = document.getElementById('material-form');
  const closeMatBtn = document.getElementById('modal-close-material');
  const cancelMatBtn = document.getElementById('btn-cancel-material');
  const matFormAlert = document.getElementById('material-form-alert');

  // Kaynak Sekmeleri
  const tabUpload = document.getElementById('tab-source-upload');
  const tabUrl = document.getElementById('tab-source-url');
  const sourceUploadBox = document.getElementById('source-upload-box');
  const sourceUrlBox = document.getElementById('source-url-box');
  const fileInput = document.getElementById('mf-file-input');
  const uploadProgress = document.getElementById('mf-upload-progress');
  const uploadStatus = document.getElementById('mf-uploaded-status');
  const uploadedFilename = document.getElementById('mf-uploaded-filename');

  function openMaterialModal(courseId = null, material = null) {
    if (!materialModal) return;
    matFormAlert.style.display = 'none';
    matFormAlert.textContent = '';
    uploadProgress.style.display = 'none';
    uploadStatus.style.display = 'none';

    // Sekmeyi Yükle moduna al
    switchSourceTab('upload');

    // Select kutusunu güncelle
    populateCourseSelect(courseId);

    if (material) {
      materialModalTitle.textContent = 'Ders Materyalini Düzenle';
      document.getElementById('mf-course-id').value = courseId || '';
      document.getElementById('mf-material-id').value = material.id || '';
      if (courseId) document.getElementById('mf-select-course').value = courseId;
      document.getElementById('mf-title').value = material.title || '';
      document.getElementById('mf-type').value = material.type || 'slides';
      document.getElementById('mf-locked').value = material.isLocked ? 'true' : 'false';
      document.getElementById('mf-file-url').value = material.fileUrl || '';
      document.getElementById('mf-size').value = material.fileSize || 'Belirtilmedi';

      // Eğer mevcut bağlantı bir URL ise doğrudan URL sekmesini aktif et
      if (material.fileUrl && !material.fileUrl.startsWith('/assets/docs/')) {
        switchSourceTab('url');
      } else if (material.fileUrl) {
        uploadStatus.style.display = 'block';
        uploadedFilename.textContent = material.fileUrl.split('/').pop();
      }
    } else {
      materialModalTitle.textContent = 'Yeni Ders Materyali Ekle';
      materialForm.reset();
      document.getElementById('mf-course-id').value = courseId || '';
      document.getElementById('mf-material-id').value = '';
      if (courseId) document.getElementById('mf-select-course').value = courseId;
      document.getElementById('mf-type').value = 'slides';
      document.getElementById('mf-locked').value = 'true';
      document.getElementById('mf-size').value = 'Belirtilmedi';
    }

    materialModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMaterialModal() {
    if (materialModal) {
      materialModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function switchSourceTab(tab) {
    if (tab === 'upload') {
      if (tabUpload) tabUpload.classList.add('active');
      if (tabUrl) tabUrl.classList.remove('active');
      if (sourceUploadBox) sourceUploadBox.style.display = 'block';
      if (sourceUrlBox) sourceUrlBox.style.display = 'none';
    } else {
      if (tabUrl) tabUrl.classList.add('active');
      if (tabUpload) tabUpload.classList.remove('active');
      if (sourceUrlBox) sourceUrlBox.style.display = 'block';
      if (sourceUploadBox) sourceUploadBox.style.display = 'none';
    }
  }

  if (tabUpload) tabUpload.addEventListener('click', () => switchSourceTab('upload'));
  if (tabUrl) tabUrl.addEventListener('click', () => switchSourceTab('url'));

  if (sourceUploadBox && fileInput) {
    sourceUploadBox.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) handleFileUpload(file);
    });

    // Drag and Drop
    sourceUploadBox.addEventListener('dragover', (e) => {
      e.preventDefault();
      sourceUploadBox.style.borderColor = 'var(--admin-navy)';
      sourceUploadBox.style.backgroundColor = '#f1f5f9';
    });
    sourceUploadBox.addEventListener('dragleave', () => {
      sourceUploadBox.style.borderColor = '#cbd5e1';
      sourceUploadBox.style.backgroundColor = '#f8fafc';
    });
    sourceUploadBox.addEventListener('drop', (e) => {
      e.preventDefault();
      sourceUploadBox.style.borderColor = '#cbd5e1';
      sourceUploadBox.style.backgroundColor = '#f8fafc';
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileUpload(e.dataTransfer.files[0]);
      }
    });
  }

  // Dosyayı Base64 Okuyup Sunucuya Yükleme
  function handleFileUpload(file) {
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      alert('Dosya boyutu 25 MB sınırını aşıyor.');
      return;
    }

    uploadProgress.style.display = 'block';
    uploadStatus.style.display = 'none';

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result;
      try {
        const res = await fetch('/api/admin/upload-material', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
          },
          body: JSON.stringify({
            fileName: file.name,
            fileBase64: base64Data
          })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          uploadProgress.style.display = 'none';
          uploadStatus.style.display = 'block';
          uploadedFilename.textContent = data.fileName;
          document.getElementById('mf-file-url').value = data.fileUrl;
          document.getElementById('mf-size').value = data.fileSize;
          showToast('Dosya başarıyla yüklendi.', 'success');
        } else {
          uploadProgress.style.display = 'none';
          alert(data.error || 'Dosya yüklenemedi.');
        }
      } catch (err) {
        uploadProgress.style.display = 'none';
        alert('Dosya yüklenirken sunucu hatası oluştu.');
      }
    };
    reader.readAsDataURL(file);
  }

  if (closeMatBtn) closeMatBtn.addEventListener('click', closeMaterialModal);
  if (cancelMatBtn) cancelMatBtn.addEventListener('click', closeMaterialModal);
  if (materialModal) {
    materialModal.addEventListener('click', (e) => {
      if (e.target === materialModal) closeMaterialModal();
    });
  }

  // Materyali Kaydet (Submit)
  if (materialForm) {
    materialForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      matFormAlert.style.display = 'none';

      const selectedCourseId = document.getElementById('mf-select-course').value;
      const matId = document.getElementById('mf-material-id').value;
      const title = document.getElementById('mf-title').value.trim();
      const type = document.getElementById('mf-type').value;
      const isLocked = document.getElementById('mf-locked').value === 'true';
      const fileUrl = document.getElementById('mf-file-url').value.trim();
      const fileSize = document.getElementById('mf-size').value.trim() || 'Belirtilmedi';

      if (!fileUrl) {
        matFormAlert.style.display = 'block';
        matFormAlert.textContent = 'Lütfen bir dosya yükleyin veya dosya bağlantısı (URL) girin.';
        return;
      }

      const saveBtn = document.getElementById('btn-save-material');
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kaydediliyor...';

      const payload = {
        title,
        type,
        isLocked,
        fileUrl,
        fileSize
      };

      try {
        const url = matId 
          ? `/api/admin/courses/${selectedCourseId}/materials/${matId}` 
          : `/api/admin/courses/${selectedCourseId}/materials`;
        const method = matId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': 'Bearer ' + authToken } : {})
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast(data.message || 'Materyal başarıyla kaydedildi.', 'success');
          closeMaterialModal();
          await Promise.all([loadCourseStats(), loadCourses()]);
        } else {
          matFormAlert.style.display = 'block';
          matFormAlert.textContent = data.error || 'Materyal kaydedilemedi.';
        }
      } catch (err) {
        matFormAlert.style.display = 'block';
        matFormAlert.textContent = 'Sunucu hatası meydana geldi.';
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Materyali Kaydet</span>';
      }
    });
  }

  // Materyali Sil
  async function deleteMaterial(courseId, materialId) {
    if (!confirm('Bu ders materyalini silmek istediğinize emin misiniz?')) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/courses/${courseId}/materials/${materialId}`, {
        method: 'DELETE',
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Materyal başarıyla silindi.', 'success');
        await Promise.all([loadCourseStats(), loadCourses()]);
      } else {
        showToast(data.error || 'Materyal silinemedi.', 'error');
      }
    } catch (err) {
      showToast('Materyal silinirken hata oluştu.', 'error');
    }
  }

  // 7.7 Filtre ve Arama Dinleyicileri
  const levelFilterPills = document.querySelectorAll('#course-level-pills .filter-pill');
  levelFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      levelFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCourseLevel = pill.getAttribute('data-level');
      renderCoursesList();
    });
  });

  const courseSearchInput = document.getElementById('course-search-input');
  if (courseSearchInput) {
    courseSearchInput.addEventListener('input', (e) => {
      courseSearchQuery = e.target.value.trim();
      renderCoursesList();
    });
  }

  const toggleAllMatsBtn = document.getElementById('btn-toggle-all-materials');
  if (toggleAllMatsBtn) {
    toggleAllMatsBtn.addEventListener('click', () => {
      allMaterialsExpanded = !allMaterialsExpanded;
      toggleAllMatsBtn.innerHTML = allMaterialsExpanded 
        ? '<i class="fas fa-compress-alt"></i> <span>Tümünü Daralt</span>'
        : '<i class="fas fa-expand-alt"></i> <span>Tümünü Göster</span>';
      renderCoursesList();
    });
  }


  // ================= 8. STAGE 3: BLOG VE DÜŞÜNCE YAZILARI YÖNETİMİ =================

  // 8.1 Makale İstatistiklerini Çek
  async function loadArticleStats() {
    try {
      const res = await fetch('/api/admin/articles/stats', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success && data.stats) {
        const totalEl = document.getElementById('stat-art-total');
        const pubEl = document.getElementById('stat-art-published');
        const draftEl = document.getElementById('stat-art-draft');
        const viewsEl = document.getElementById('stat-art-views');
        const badgeEl = document.getElementById('articles-count-badge');

        if (totalEl) totalEl.textContent = data.stats.total || 0;
        if (pubEl) pubEl.textContent = data.stats.published || 0;
        if (draftEl) draftEl.textContent = data.stats.draft || 0;
        if (viewsEl) viewsEl.textContent = (data.stats.totalViews || 0).toLocaleString();

        if (badgeEl) {
          badgeEl.textContent = data.stats.total || 0;
          badgeEl.style.display = data.stats.total > 0 ? 'inline-block' : 'none';
        }
      }
    } catch (err) {
      console.error('Article stats error:', err);
    }
  }

  // 8.2 Makaleleri Çek
  async function loadArticles() {
    try {
      const res = await fetch('/api/admin/articles', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success) {
        allArticles = data.articles || [];
        renderArticlesTable();
      }
    } catch (err) {
      console.error('Articles fetch error:', err);
      showToast('Yazılar listelenirken hata oluştu.', 'error');
    }
  }

  // 8.3 Makaleler Tablosunu Ekrana Bas
  function renderArticlesTable() {
    const tbody = document.getElementById('articles-table-body');
    const emptyNotice = document.getElementById('articles-empty-notice');
    if (!tbody) return;

    let filtered = allArticles.filter(art => {
      // Durum Filtresi
      if (activeArticleStatus !== 'all' && art.status !== activeArticleStatus) return false;

      // Kategori Filtresi
      if (activeArticleCategory !== 'all') {
        const catSlug = art.categorySlug || '';
        const catName = (art.category || '').toLowerCase();
        if (catSlug !== activeArticleCategory && !catName.includes(activeArticleCategory.toLowerCase())) {
          return false;
        }
      }

      // Arama Filtresi
      if (articleSearchQuery) {
        const q = articleSearchQuery.toLowerCase();
        const str = `${art.title || ''} ${art.titleEn || ''} ${art.category || ''} ${art.excerpt || ''} ${(art.tags || []).join(' ')}`.toLowerCase();
        if (!str.includes(q)) return false;
      }

      return true;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      if (emptyNotice) emptyNotice.style.display = 'block';
      return;
    }
    if (emptyNotice) emptyNotice.style.display = 'none';

    filtered.forEach(art => {
      const tr = document.createElement('tr');

      // Görsel
      const thumbCol = document.createElement('td');
      const img = document.createElement('img');
      img.className = 'article-table-thumb';
      img.src = art.image || '/assets/img/blog.webp';
      img.alt = art.title || '';
      img.onerror = () => { img.src = '/assets/img/blog.webp'; };
      thumbCol.appendChild(img);
      tr.appendChild(thumbCol);

      // Başlık & Kategori
      const titleCol = document.createElement('td');
      const featuredBadge = art.isFeatured
        ? `<span style="display:inline-flex; align-items:center; gap:3px; background:#fef3c7; color:#92400e; font-size:0.7rem; font-weight:700; padding:2px 6px; border-radius:4px; margin-left:6px;"><i class="fas fa-star" style="color:#d97706;"></i> Öne Çıkan</span>`
        : '';
      titleCol.innerHTML = `
        <div class="article-row-title">${escapeHtml(art.title)} ${featuredBadge}</div>
        ${art.titleEn ? `<div class="article-row-meta"><i class="fas fa-globe" style="font-size:0.75rem; margin-right:3px;"></i> ${escapeHtml(art.titleEn)}</div>` : ''}
        <div style="margin-top:4px;">
          <span class="badge-category">${escapeHtml(art.category || 'Genel')}</span>
        </div>
      `;
      tr.appendChild(titleCol);

      // Yayın Tarihi
      const dateCol = document.createElement('td');
      dateCol.innerHTML = `
        <div style="font-size:0.85rem; font-weight:600; color:var(--admin-navy);">${escapeHtml(art.date || art.publishDate || '-')}</div>
        <div style="font-size:0.75rem; color:var(--admin-text-muted); margin-top:2px;"><i class="far fa-clock"></i> ${escapeHtml(art.readTime || '')}</div>
      `;
      tr.appendChild(dateCol);

      // Okunma
      const viewsCol = document.createElement('td');
      viewsCol.innerHTML = `
        <div style="font-size:0.85rem; font-weight:600; color:var(--admin-navy);"><i class="far fa-eye" style="color:var(--admin-gold); margin-right:4px;"></i> ${(art.views || 0).toLocaleString()}</div>
      `;
      tr.appendChild(viewsCol);

      // Durum
      const statusCol = document.createElement('td');
      if (art.status === 'published') {
        statusCol.innerHTML = `<span class="badge-published"><i class="fas fa-check-circle"></i> Yayında</span>`;
      } else {
        statusCol.innerHTML = `<span class="badge-draft"><i class="fas fa-pen-nib"></i> Taslak</span>`;
      }
      tr.appendChild(statusCol);

      // İşlemler
      const actionsCol = document.createElement('td');
      actionsCol.style.textAlign = 'right';

      const isPub = art.status === 'published';
      actionsCol.innerHTML = `
        <div style="display:inline-flex; gap:6px; justify-content:flex-end;">
          <a href="../yazilar.html#${art.id}" target="_blank" class="btn-table-action" title="Sitede Görüntüle / Oku">
            <i class="fas fa-external-link-alt"></i>
          </a>
          <button type="button" class="btn-table-action btn-table-status" data-id="${art.id}" data-current="${art.status}" title="${isPub ? 'Taslağa Al (Gizle)' : 'Yayına Al (Herkese Aç)'}">
            <i class="fas fa-${isPub ? 'eye-slash' : 'paper-plane'}"></i>
          </button>
          <button type="button" class="btn-table-action btn-table-edit" data-id="${art.id}" title="Yazıyı Düzenle">
            <i class="fas fa-edit"></i>
          </button>
          <button type="button" class="btn-table-action btn-table-delete" data-id="${art.id}" title="Yazıyı Sil">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      `;
      tr.appendChild(actionsCol);

      tbody.appendChild(tr);
    });

    wireArticleTableActions();
  }

  // 8.4 Tablo İçi Buton Dinleyicileri
  function wireArticleTableActions() {
    // Düzenle
    document.querySelectorAll('#articles-table-body .btn-table-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const artId = btn.getAttribute('data-id');
        openArticleModal(artId);
      });
    });

    // Durum Değiştir (Yayında <-> Taslak)
    document.querySelectorAll('#articles-table-body .btn-table-status').forEach(btn => {
      btn.addEventListener('click', async () => {
        const artId = btn.getAttribute('data-id');
        const current = btn.getAttribute('data-current');
        const newStatus = current === 'published' ? 'draft' : 'published';

        try {
          const res = await fetch(`/api/admin/articles/${artId}/status`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': authToken ? 'Bearer ' + authToken : ''
            },
            body: JSON.stringify({ status: newStatus })
          });
          const data = await res.json();
          if (res.ok && data.success) {
            showToast(data.message || 'Durum güncellendi.', 'success');
            await Promise.all([loadArticleStats(), loadArticles()]);
          } else {
            showToast(data.error || 'Durum değiştirilemedi.', 'error');
          }
        } catch (err) {
          showToast('İşlem sırasında bağlantı hatası oluştu.', 'error');
        }
      });
    });

    // Sil
    document.querySelectorAll('#articles-table-body .btn-table-delete').forEach(btn => {
      btn.addEventListener('click', async () => {
        const artId = btn.getAttribute('data-id');
        const art = allArticles.find(a => a.id === artId);
        const title = art ? art.title : 'Bu yazıyı';

        if (!confirm(`"${title}" başlıklı yazıyı kalıcı olarak silmek istediğinize emin misiniz?`)) {
          return;
        }

        try {
          const res = await fetch(`/api/admin/articles/${artId}`, {
            method: 'DELETE',
            headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
          });
          const data = await res.json();
          if (res.ok && data.success) {
            showToast('Yazı başarıyla silindi.', 'success');
            await Promise.all([loadArticleStats(), loadArticles()]);
          } else {
            showToast(data.error || 'Yazı silinemedi.', 'error');
          }
        } catch (err) {
          showToast('Yazı silinirken bağlantı hatası oluştu.', 'error');
        }
      });
    });
  }

  // 8.5 Makale Modalı Aç / Kapat
  const articleModal = document.getElementById('article-modal');
  const articleModalClose = document.getElementById('modal-close-article');
  const articleModalCancel = document.getElementById('btn-cancel-article');
  const btnNewArticle = document.getElementById('btn-new-article');
  const articleForm = document.getElementById('article-form');
  const articleFormAlert = document.getElementById('article-form-alert');
  const modalTabTr = document.getElementById('modal-tab-art-tr');
  const modalTabEn = document.getElementById('modal-tab-art-en');
  const modalTabSettings = document.getElementById('modal-tab-art-settings');
  const panelTr = document.getElementById('art-panel-tr');
  const panelEn = document.getElementById('art-panel-en');
  const panelSettings = document.getElementById('art-panel-settings');
  const afImgPreview = document.getElementById('af-img-preview');
  const afImage = document.getElementById('af-image');
  const afImgFileInput = document.getElementById('af-img-file-input');
  const btnUploadArtImg = document.getElementById('btn-upload-art-img');

  function openArticleModal(articleId = null) {
    if (!articleModal) return;
    if (articleFormAlert) articleFormAlert.style.display = 'none';

    // Sekmeyi TR'ye getir
    switchArticleModalTab('tr');

    if (articleId) {
      // Düzenleme Modu
      const art = allArticles.find(a => a.id === articleId);
      if (!art) {
        showToast('Yazı bulunamadı.', 'error');
        return;
      }
      document.getElementById('article-modal-title').textContent = 'Düşünce Yazısını Düzenle';
      document.getElementById('af-article-id').value = art.id;

      // TR
      document.getElementById('af-title').value = art.title || '';
      document.getElementById('af-category').value = art.category || 'Dijital Eğitim';
      document.getElementById('af-readtime').value = art.readTime || '4 dk okuma';
      document.getElementById('af-excerpt').value = art.excerpt || '';
      document.getElementById('af-content').value = art.contentHtml || '';
      document.getElementById('af-tags').value = (art.tags || []).join(', ');

      // EN
      document.getElementById('af-title-en').value = art.titleEn || '';
      document.getElementById('af-category-en').value = art.categoryEn || '';
      document.getElementById('af-readtime-en').value = art.readTimeEn || '4 min read';
      document.getElementById('af-excerpt-en').value = art.excerptEn || '';
      document.getElementById('af-content-en').value = art.contentHtmlEn || '';
      document.getElementById('af-tags-en').value = (art.tagsEn || []).join(', ');

      // Ayarlar
      if (afImage) afImage.value = art.image || '/assets/img/blog.webp';
      if (afImgPreview) afImgPreview.src = art.image || '/assets/img/blog.webp';
      document.getElementById('af-publish-date').value = art.publishDate || (new Date().toISOString().split('T')[0]);
      document.getElementById('af-status').value = art.status || 'published';
      document.getElementById('af-featured').checked = Boolean(art.isFeatured);
    } else {
      // Yeni Ekleme Modu
      document.getElementById('article-modal-title').textContent = 'Yeni Düşünce Yazısı Ekle';
      document.getElementById('af-article-id').value = '';
      if (articleForm) articleForm.reset();

      const today = new Date().toISOString().split('T')[0];
      document.getElementById('af-publish-date').value = today;
      document.getElementById('af-readtime').value = '4 dk okuma';
      document.getElementById('af-readtime-en').value = '4 min read';
      if (afImage) afImage.value = '/assets/img/blog.webp';
      if (afImgPreview) afImgPreview.src = '/assets/img/blog.webp';
      document.getElementById('af-status').value = 'published';
      document.getElementById('af-featured').checked = false;
    }

    articleModal.classList.add('active');
    articleModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleModal() {
    if (!articleModal) return;
    articleModal.classList.remove('active');
    articleModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (articleModalClose) articleModalClose.addEventListener('click', closeArticleModal);
  if (articleModalCancel) articleModalCancel.addEventListener('click', closeArticleModal);
  if (btnNewArticle) btnNewArticle.addEventListener('click', () => openArticleModal(null));

  // Sekme Değişimi
  function switchArticleModalTab(tab) {
    if (!modalTabTr || !modalTabEn || !modalTabSettings) return;

    modalTabTr.classList.remove('active');
    modalTabEn.classList.remove('active');
    modalTabSettings.classList.remove('active');

    panelTr.style.display = 'none';
    panelEn.style.display = 'none';
    panelSettings.style.display = 'none';

    if (tab === 'tr') {
      modalTabTr.classList.add('active');
      panelTr.style.display = 'block';
    } else if (tab === 'en') {
      modalTabEn.classList.add('active');
      panelEn.style.display = 'block';
    } else if (tab === 'settings') {
      modalTabSettings.classList.add('active');
      panelSettings.style.display = 'block';
    }
  }

  if (modalTabTr) modalTabTr.addEventListener('click', () => switchArticleModalTab('tr'));
  if (modalTabEn) modalTabEn.addEventListener('click', () => switchArticleModalTab('en'));
  if (modalTabSettings) modalTabSettings.addEventListener('click', () => switchArticleModalTab('settings'));

  // Kapak Görseli URL değiştiğinde önizlemeyi güncelle
  if (afImage && afImgPreview) {
    afImage.addEventListener('input', () => {
      afImgPreview.src = afImage.value.trim() || '/assets/img/blog.webp';
    });
  }

  // Hazır Şablon Görsel Butonları
  document.querySelectorAll('.btn-preset-img').forEach(btn => {
    btn.addEventListener('click', () => {
      const imgSrc = btn.getAttribute('data-img');
      if (afImage) afImage.value = imgSrc;
      if (afImgPreview) afImgPreview.src = imgSrc;
    });
  });

  // Bilgisayardan Görsel Yükle
  if (btnUploadArtImg && afImgFileInput) {
    btnUploadArtImg.addEventListener('click', () => afImgFileInput.click());

    afImgFileInput.addEventListener('change', () => {
      const file = afImgFileInput.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('Lütfen geçerli bir görsel dosyası seçin (PNG, JPG, WebP).', 'error');
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        showToast('Görsel boyutu en fazla 10 MB olabilir.', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target.result;
        btnUploadArtImg.disabled = true;
        btnUploadArtImg.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Yükleniyor...</span>';

        try {
          const res = await fetch('/api/admin/upload-article-image', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': authToken ? 'Bearer ' + authToken : ''
            },
            body: JSON.stringify({
              fileName: file.name,
              fileBase64: base64Data
            })
          });

          const data = await res.json();
          if (res.ok && data.success) {
            afImage.value = data.imageUrl;
            if (afImgPreview) afImgPreview.src = data.imageUrl;
            showToast('Görsel başarıyla yüklendi!', 'success');
          } else {
            showToast(data.error || 'Görsel yüklenemedi.', 'error');
          }
        } catch (err) {
          showToast('Görsel sunucuya aktarılırken hata oluştu.', 'error');
        } finally {
          btnUploadArtImg.disabled = false;
          btnUploadArtImg.innerHTML = '<i class="fas fa-upload"></i> <span>Bilgisayardan Yeni Görsel Yükle</span>';
          afImgFileInput.value = '';
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // Zengin Metin Düzenleme Araç Çubuğu Butonları
  document.querySelectorAll('.btn-fmt').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-tag');
      const targetId = btn.getAttribute('data-target');
      const textarea = document.getElementById(targetId);
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selected = textarea.value.substring(start, end);

      let replacement = '';
      if (tag === 'b') {
        replacement = `<strong>${selected || 'Kalın Metin'}</strong>`;
      } else if (tag === 'i') {
        replacement = `<em>${selected || 'İtalik Metin'}</em>`;
      } else if (tag === 'h2') {
        replacement = `\n<h2>${selected || 'Alt Başlık'}</h2>\n`;
      } else if (tag === 'h3') {
        replacement = `\n<h3>${selected || 'Küçük Başlık'}</h3>\n`;
      } else if (tag === 'quote') {
        replacement = `\n<div class="article-quote-box">\n  <i class="fas fa-quote-left"></i>\n  <blockquote>\n    "${selected || 'Alıntı metni buraya...'}"\n  </blockquote>\n</div>\n`;
      } else if (tag === 'list') {
        replacement = `\n<ul class="article-list">\n  <li><strong>Madde 1:</strong> ${selected || 'Açıklama'}</li>\n  <li><strong>Madde 2:</strong> Açıklama</li>\n</ul>\n`;
      } else if (tag === 'highlight') {
        replacement = `\n<div class="article-highlight-box">\n  <div class="highlight-title"><i class="fas fa-lightbulb"></i> Önemli Not</div>\n  <p>${selected || 'Vurgulanmak istenen kilit mesaj...'}</p>\n</div>\n`;
      }

      textarea.focus();
      textarea.setRangeText(replacement, start, end, 'end');
    });
  });

  // Taslak Olarak Kaydet Butonu
  const btnSaveDraft = document.getElementById('btn-save-as-draft');
  if (btnSaveDraft) {
    btnSaveDraft.addEventListener('click', () => {
      document.getElementById('af-status').value = 'draft';
      if (articleForm) articleForm.requestSubmit();
    });
  }

  // Makale Form Gönderimi (POST / PUT)
  if (articleForm) {
    articleForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const artId = document.getElementById('af-article-id').value.trim();
      const title = document.getElementById('af-title').value.trim();
      const content = document.getElementById('af-content').value.trim();

      if (!title || !content) {
        switchArticleModalTab('tr');
        articleFormAlert.style.display = 'block';
        articleFormAlert.textContent = 'Lütfen Türkçe başlık ve yazı gövdesini eksiksiz doldurun.';
        return;
      }

      const saveBtn = document.getElementById('btn-save-article');
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Kaydediliyor...</span>';

      const payload = {
        title,
        titleEn: document.getElementById('af-title-en').value.trim(),
        category: document.getElementById('af-category').value.trim(),
        categoryEn: document.getElementById('af-category-en').value.trim(),
        readTime: document.getElementById('af-readtime').value.trim(),
        readTimeEn: document.getElementById('af-readtime-en').value.trim(),
        excerpt: document.getElementById('af-excerpt').value.trim(),
        excerptEn: document.getElementById('af-excerpt-en').value.trim(),
        contentHtml: content,
        contentHtmlEn: document.getElementById('af-content-en').value.trim(),
        tags: document.getElementById('af-tags').value.split(',').map(t => t.trim()).filter(Boolean),
        tagsEn: document.getElementById('af-tags-en').value.split(',').map(t => t.trim()).filter(Boolean),
        image: afImage.value.trim() || '/assets/img/blog.webp',
        publishDate: document.getElementById('af-publish-date').value || (new Date().toISOString().split('T')[0]),
        status: document.getElementById('af-status').value || 'published',
        isFeatured: document.getElementById('af-featured').checked
      };

      try {
        const url = artId ? `/api/admin/articles/${artId}` : '/api/admin/articles';
        const method = artId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authToken ? 'Bearer ' + authToken : ''
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast(data.message || 'Yazı başarıyla kaydedildi!', 'success');
          closeArticleModal();
      closePublicationModal();
          await Promise.all([loadArticleStats(), loadArticles()]);
        } else {
          articleFormAlert.style.display = 'block';
          articleFormAlert.textContent = data.error || 'Yazı kaydedilemedi.';
        }
      } catch (err) {
        articleFormAlert.style.display = 'block';
        articleFormAlert.textContent = 'Sunucuyla iletişim kurulurken hata oluştu.';
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Yayına Al &amp; Kaydet</span>';
      }
    });
  }

  // 8.6 Arama ve Filtre Dinleyicileri
  const artStatusPills = document.querySelectorAll('#article-status-pills .filter-pill');
  artStatusPills.forEach(pill => {
    pill.addEventListener('click', () => {
      artStatusPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeArticleStatus = pill.getAttribute('data-status');
      renderArticlesTable();
    });
  });

  const artCategoryFilter = document.getElementById('article-category-filter');
  if (artCategoryFilter) {
    artCategoryFilter.addEventListener('change', (e) => {
      activeArticleCategory = e.target.value;
      renderArticlesTable();
    });
  }

  const artSearchInput = document.getElementById('article-search-input');
  if (artSearchInput) {
    artSearchInput.addEventListener('input', (e) => {
      articleSearchQuery = e.target.value.trim();
      renderArticlesTable();
    });
  }



  // ================= 9. STAGE 4: AKADEMİK YAYINLAR YÖNETİMİ =================

  // 9.1 Yayın İstatistiklerini Çek
  async function loadPublicationStats() {
    try {
      const res = await fetch('/api/admin/publications/stats', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success && data.stats) {
        const totalEl = document.getElementById('stat-pub-total');
        const artEl = document.getElementById('stat-pub-articles');
        const procEl = document.getElementById('stat-pub-proceedings');
        const idxEl = document.getElementById('stat-pub-indexed');
        const badgeEl = document.getElementById('pubs-count-badge');

        if (totalEl) totalEl.textContent = data.stats.total || 0;
        if (artEl) artEl.textContent = data.stats.makaleCount || 0;
        if (procEl) procEl.textContent = data.stats.bildiriCount || 0;
        if (idxEl) idxEl.textContent = `${data.stats.sciCount || 0} SCI / ${data.stats.trDizinCount || 0} TR Dizin`;

        if (badgeEl) {
          badgeEl.textContent = data.stats.total || 0;
          badgeEl.style.display = data.stats.total > 0 ? 'inline-block' : 'none';
        }

        const pillAll = document.getElementById('pill-count-all');
        const pillMak = document.getElementById('pill-count-makale');
        const pillBil = document.getElementById('pill-count-bildiri');
        if (pillAll) pillAll.textContent = data.stats.total || 0;
        if (pillMak) pillMak.textContent = data.stats.makaleCount || 0;
        if (pillBil) pillBil.textContent = data.stats.bildiriCount || 0;

        // Yıl Filtresi Dropdown'unu Doldur
        const yearFilter = document.getElementById('pub-admin-year-filter');
        if (yearFilter && Array.isArray(data.stats.years)) {
          const currentVal = yearFilter.value;
          yearFilter.innerHTML = '<option value="all">Tüm Yıllar</option>';
          data.stats.years.forEach(y => {
            const opt = document.createElement('option');
            opt.value = y;
            opt.textContent = `${y} Yılı`;
            yearFilter.appendChild(opt);
          });
          yearFilter.value = currentVal || 'all';
        }
      }
    } catch (err) {
      console.error('Publication stats error:', err);
    }
  }

  // 9.2 Yayınları Çek
  async function loadPublications() {
    try {
      const res = await fetch('/api/admin/publications', {
        headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data.success) {
        allPublications = data.publications || [];
        renderPublicationsTable();
      }
    } catch (err) {
      console.error('Publications fetch error:', err);
      showToast('Yayınlar listelenirken hata oluştu.', 'error');
    }
  }

  // 9.3 Yayınlar Tablosunu Ekrana Bas (Filtreleme & Sayfalama)
  function renderPublicationsTable() {
    const tbody = document.getElementById('publications-table-body');
    const emptyNotice = document.getElementById('pubs-empty-notice');
    const pageInfo = document.getElementById('pub-admin-page-info');
    const paginationNav = document.getElementById('pub-admin-pagination');
    if (!tbody) return;

    let filtered = allPublications.filter(p => {
      // Kategori Filtresi
      if (activePubCategory !== 'all' && p.category !== activePubCategory) return false;

      // Yıl Filtresi
      if (activePubYear !== 'all' && String(p.year) !== activePubYear) return false;

      // Kapsam Filtresi
      if (activePubScope !== 'all') {
        const sc = (p.scope || '').toLowerCase();
        if (activePubScope.toLowerCase() === 'ulusal' && sc !== 'ulusal') return false;
        if (activePubScope.toLowerCase() === 'uluslararası' && !sc.includes('uluslararası')) return false;
      }

      // Metin Arama
      if (pubSearchQuery) {
        const q = pubSearchQuery.toLowerCase();
        const str = `${p.title || ''} ${p.titleEn || ''} ${p.journal || ''} ${p.authors || ''} ${p.indexPill || ''} ${p.typeTag || ''} ${p.year || ''}`.toLowerCase();
        if (!str.includes(q)) return false;
      }

      return true;
    });

    tbody.innerHTML = '';

    const totalFiltered = filtered.length;
    if (totalFiltered === 0) {
      if (emptyNotice) emptyNotice.style.display = 'block';
      if (pageInfo) pageInfo.textContent = 'Sonuç bulunamadı';
      if (paginationNav) paginationNav.innerHTML = '';
      return;
    }
    if (emptyNotice) emptyNotice.style.display = 'none';

    // Sayfalama Hesaplamaları
    const totalPages = Math.ceil(totalFiltered / PUBS_PER_PAGE) || 1;
    if (pubCurrentPage > totalPages) pubCurrentPage = totalPages;
    if (pubCurrentPage < 1) pubCurrentPage = 1;

    const startIndex = (pubCurrentPage - 1) * PUBS_PER_PAGE;
    const endIndex = Math.min(startIndex + PUBS_PER_PAGE, totalFiltered);
    const pageSlice = filtered.slice(startIndex, endIndex);

    if (pageInfo) {
      pageInfo.innerHTML = `Toplam <strong>${totalFiltered}</strong> yayından ${startIndex + 1} - ${endIndex} arası gösteriliyor (Sayfa ${pubCurrentPage} / ${totalPages})`;
    }

    // Sayfa Butonları
    if (paginationNav) {
      paginationNav.innerHTML = '';

      // Önceki Butonu
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'topbar-btn';
      prevBtn.style.padding = '4px 10px';
      prevBtn.style.fontSize = '0.78rem';
      prevBtn.disabled = pubCurrentPage === 1;
      prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
      prevBtn.onclick = () => { if (pubCurrentPage > 1) { pubCurrentPage--; renderPublicationsTable(); } };
      paginationNav.appendChild(prevBtn);

      // Sayfa Numaraları
      const maxButtons = 5;
      let startP = Math.max(1, pubCurrentPage - 2);
      let endP = Math.min(totalPages, startP + maxButtons - 1);
      if (endP - startP < maxButtons - 1) {
        startP = Math.max(1, endP - maxButtons + 1);
      }

      for (let pNum = startP; pNum <= endP; pNum++) {
        const pageBtn = document.createElement('button');
        pageBtn.type = 'button';
        pageBtn.className = `topbar-btn ${pNum === pubCurrentPage ? 'topbar-btn-primary' : ''}`;
        pageBtn.style.padding = '4px 10px';
        pageBtn.style.fontSize = '0.78rem';
        pageBtn.textContent = pNum;
        const targetPage = pNum;
        pageBtn.onclick = () => { pubCurrentPage = targetPage; renderPublicationsTable(); };
        paginationNav.appendChild(pageBtn);
      }

      // Sonraki Butonu
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'topbar-btn';
      nextBtn.style.padding = '4px 10px';
      nextBtn.style.fontSize = '0.78rem';
      nextBtn.disabled = pubCurrentPage === totalPages;
      nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
      nextBtn.onclick = () => { if (pubCurrentPage < totalPages) { pubCurrentPage++; renderPublicationsTable(); } };
      paginationNav.appendChild(nextBtn);
    }

    // Satırları Ekle
    pageSlice.forEach(p => {
      const tr = document.createElement('tr');

      // Yıl & Kategori
      const yearCol = document.createElement('td');
      const isMakale = p.category === 'makale';
      yearCol.innerHTML = `
        <div class="pub-row-year">${escapeHtml(p.year)}</div>
        <div style="margin-top:5px;">
          <span class="${isMakale ? 'pub-pill-makale' : 'pub-pill-bildiri'}">
            <i class="fas ${isMakale ? 'fa-file-alt' : 'fa-microphone-alt'}" style="font-size:0.65rem; margin-right:2px;"></i>
            ${escapeHtml(p.typeTag || (isMakale ? 'Özgün Makale' : 'Bildiri'))}
          </span>
        </div>
      `;
      tr.appendChild(yearCol);

      // Başlık, Dergi & Yazarlar
      const mainCol = document.createElement('td');
      mainCol.innerHTML = `
        <div class="pub-row-title">${escapeHtml(p.title)}</div>
        ${p.titleEn && p.titleEn !== p.title ? `<div style="font-size:0.8rem; color:var(--admin-text-muted); margin-bottom:4px;"><i class="fas fa-globe" style="font-size:0.75rem; margin-right:3px;"></i> ${escapeHtml(p.titleEn)}</div>` : ''}
        ${p.journal ? `<div class="pub-row-journal"><i class="fas fa-book-open" style="color:var(--admin-gold); font-size:0.75rem;"></i> <span>${escapeHtml(p.journal)}</span></div>` : ''}
        ${p.authors ? `<div class="pub-row-authors"><i class="fas fa-feather-alt" style="color:var(--admin-text-muted); font-size:0.75rem;"></i> <span>${escapeHtml(p.authors)}</span></div>` : ''}
      `;
      tr.appendChild(mainCol);

      // İndeks & Kapsam
      const metaCol = document.createElement('td');
      const isInt = (p.scope || '').toLowerCase().includes('uluslararası');
      metaCol.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-start;">
          <span class="badge" style="background:#f1f5f9; color:var(--admin-navy); font-weight:600; font-size:0.72rem; border:1px solid var(--admin-border);">
            <i class="fas fa-award" style="color:var(--admin-gold); margin-right:3px;"></i> ${escapeHtml(p.indexPill || '-')}
          </span>
          <span class="${isInt ? 'badge-scope-int' : 'badge-scope-nat'}">
            &bull; ${escapeHtml(p.scope || (isInt ? 'Uluslararası' : 'Ulusal'))}
          </span>
        </div>
      `;
      tr.appendChild(metaCol);

      // İşlemler
      const actionsCol = document.createElement('td');
      actionsCol.style.textAlign = 'right';

      const directLink = p.doi ? (p.doi.startsWith('http') ? p.doi : `https://doi.org/${p.doi}`) : p.url;
      actionsCol.innerHTML = `
        <div style="display:inline-flex; gap:6px; justify-content:flex-end;">
          ${directLink ? `
            <a href="${escapeHtml(directLink)}" target="_blank" rel="noopener noreferrer" class="btn-table-action" title="Yayın Linkini Aç">
              <i class="fas fa-external-link-alt"></i>
            </a>` : ''}
          <button type="button" class="btn-table-action btn-pub-edit" data-id="${p.id}" title="Yayını Düzenle">
            <i class="fas fa-edit"></i>
          </button>
          <button type="button" class="btn-table-action btn-pub-delete" data-id="${p.id}" title="Yayını Sil">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      `;
      tr.appendChild(actionsCol);

      tbody.appendChild(tr);
    });

    wirePublicationTableActions();
  }

  // 9.4 Tablo Buton Olayları
  function wirePublicationTableActions() {
    // Düzenle
    document.querySelectorAll('#publications-table-body .btn-pub-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const pubId = btn.getAttribute('data-id');
        openPublicationModal(pubId);
      });
    });

    // Sil
    document.querySelectorAll('#publications-table-body .btn-pub-delete').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pubId = btn.getAttribute('data-id');
        const pub = allPublications.find(p => p.id === pubId);
        const title = pub ? pub.title : 'Bu yayını';

        if (!confirm(`"${title}" başlıklı akademik yayını silmek istediğinize emin misiniz?`)) {
          return;
        }

        try {
          const res = await fetch(`/api/admin/publications/${pubId}`, {
            method: 'DELETE',
            headers: authToken ? { 'Authorization': 'Bearer ' + authToken } : {}
          });
          const data = await res.json();
          if (res.ok && data.success) {
            showToast('Yayın başarıyla silindi.', 'success');
            await Promise.all([loadPublicationStats(), loadPublications()]);
          } else {
            showToast(data.error || 'Yayın silinemedi.', 'error');
          }
        } catch (err) {
          showToast('Yayın silinirken bağlantı hatası oluştu.', 'error');
        }
      });
    });
  }

  // 9.5 Yayın Modalı Aç / Kapat
  const publicationModal = document.getElementById('publication-modal');
  const pubModalClose = document.getElementById('modal-close-publication');
  const pubModalCancel = document.getElementById('btn-cancel-publication');
  const btnNewPublication = document.getElementById('btn-new-publication');
  const publicationForm = document.getElementById('publication-form');
  const pubFormAlert = document.getElementById('pub-form-alert');

  function openPublicationModal(pubId = null) {
    if (!publicationModal) return;
    if (pubFormAlert) pubFormAlert.style.display = 'none';

    if (pubId) {
      // Düzenle Modu
      const pub = allPublications.find(p => p.id === pubId);
      if (!pub) {
        showToast('Yayın bulunamadı.', 'error');
        return;
      }
      document.getElementById('publication-modal-title').textContent = 'Akademik Yayını Düzenle';
      document.getElementById('pf-pub-id').value = pub.id;
      document.getElementById('pf-title').value = pub.title || '';
      document.getElementById('pf-title-en').value = pub.titleEn || '';
      document.getElementById('pf-category').value = pub.category || 'makale';
      document.getElementById('pf-year').value = pub.year || new Date().getFullYear();
      document.getElementById('pf-scope').value = pub.scope || 'Uluslararası';
      document.getElementById('pf-type-tag').value = pub.typeTag || (pub.category === 'makale' ? 'Özgün Makale' : 'Bildiri');
      document.getElementById('pf-index-pill').value = pub.indexPill || '';
      document.getElementById('pf-journal').value = pub.journal || '';
      document.getElementById('pf-authors').value = pub.authors || '';
      document.getElementById('pf-doi').value = pub.doi || '';
      document.getElementById('pf-url').value = pub.url || '';
    } else {
      // Yeni Ekle Modu
      document.getElementById('publication-modal-title').textContent = 'Yeni Akademik Yayın Ekle';
      document.getElementById('pf-pub-id').value = '';
      if (publicationForm) publicationForm.reset();
      document.getElementById('pf-year').value = new Date().getFullYear();
      document.getElementById('pf-category').value = 'makale';
      document.getElementById('pf-type-tag').value = 'Özgün Makale';
      document.getElementById('pf-index-pill').value = 'SCI-Expanded';
      document.getElementById('pf-scope').value = 'Uluslararası';
      document.getElementById('pf-authors').value = 'Çetinkaya, C.';
    }

    publicationModal.classList.add('active');
    publicationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePublicationModal() {
    if (!publicationModal) return;
    publicationModal.classList.remove('active');
    publicationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (pubModalClose) pubModalClose.addEventListener('click', closePublicationModal);
  if (pubModalCancel) pubModalCancel.addEventListener('click', closePublicationModal);
  if (btnNewPublication) btnNewPublication.addEventListener('click', () => openPublicationModal(null));

  // Kategori seçilince tür açıklamasını otomatik öner
  const pfCategorySelect = document.getElementById('pf-category');
  if (pfCategorySelect) {
    pfCategorySelect.addEventListener('change', (e) => {
      const typeTagInput = document.getElementById('pf-type-tag');
      const idxInput = document.getElementById('pf-index-pill');
      if (e.target.value === 'makale') {
        if (typeTagInput && !typeTagInput.value) typeTagInput.value = 'Özgün Makale';
        if (idxInput && !idxInput.value) idxInput.value = 'TR DİZİN';
      } else if (e.target.value === 'bildiri') {
        if (typeTagInput && (!typeTagInput.value || typeTagInput.value === 'Özgün Makale')) typeTagInput.value = 'Tam metin bildiri';
        if (idxInput && idxInput.value === 'TR DİZİN') idxInput.value = 'Bildiri';
      }
    });
  }

  // Yayın Form Gönderimi (POST / PUT)
  if (publicationForm) {
    publicationForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const pubId = document.getElementById('pf-pub-id').value.trim();
      const title = document.getElementById('pf-title').value.trim();
      const year = document.getElementById('pf-year').value.trim();
      const category = document.getElementById('pf-category').value;
      const journal = document.getElementById('pf-journal').value.trim();
      const authors = document.getElementById('pf-authors').value.trim();

      if (!title || !year || !journal || !authors) {
        pubFormAlert.style.display = 'block';
        pubFormAlert.textContent = 'Lütfen başlık, yıl, dergi/konferans ve yazar alanlarını doldurun.';
        return;
      }

      const saveBtn = document.getElementById('btn-save-publication');
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Kaydediliyor...</span>';

      const scope = document.getElementById('pf-scope').value;
      const payload = {
        title,
        titleEn: document.getElementById('pf-title-en').value.trim() || title,
        category,
        year,
        scope,
        scopeEn: scope === 'Ulusal' ? 'National' : 'International',
        typeTag: document.getElementById('pf-type-tag').value.trim() || (category === 'makale' ? 'Özgün Makale' : 'Bildiri'),
        typeTagEn: category === 'makale' ? 'Original Article' : 'Conference Paper',
        indexPill: document.getElementById('pf-index-pill').value.trim() || (category === 'makale' ? 'TR DİZİN' : 'Bildiri'),
        journal,
        journalEn: journal,
        authors,
        doi: document.getElementById('pf-doi').value.trim(),
        url: document.getElementById('pf-url').value.trim()
      };

      try {
        const url = pubId ? `/api/admin/publications/${pubId}` : '/api/admin/publications';
        const method = pubId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authToken ? 'Bearer ' + authToken : ''
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          showToast(data.message || 'Yayın başarıyla kaydedildi!', 'success');
          closePublicationModal();
          await Promise.all([loadPublicationStats(), loadPublications()]);
        } else {
          pubFormAlert.style.display = 'block';
          pubFormAlert.textContent = data.error || 'Yayın kaydedilemedi.';
        }
      } catch (err) {
        pubFormAlert.style.display = 'block';
        pubFormAlert.textContent = 'Sunucuyla iletişim kurulurken hata meydana geldi.';
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Yayını Kaydet</span>';
      }
    });
  }

  // 9.6 Filtre ve Arama Dinleyicileri
  const pubCategoryPills = document.querySelectorAll('#pub-admin-category-pills .filter-pill');
  pubCategoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pubCategoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activePubCategory = pill.getAttribute('data-category');
      pubCurrentPage = 1;
      renderPublicationsTable();
    });
  });

  const pubYearFilter = document.getElementById('pub-admin-year-filter');
  if (pubYearFilter) {
    pubYearFilter.addEventListener('change', (e) => {
      activePubYear = e.target.value;
      pubCurrentPage = 1;
      renderPublicationsTable();
    });
  }

  const pubScopeFilter = document.getElementById('pub-admin-scope-filter');
  if (pubScopeFilter) {
    pubScopeFilter.addEventListener('change', (e) => {
      activePubScope = e.target.value;
      pubCurrentPage = 1;
      renderPublicationsTable();
    });
  }

  const pubSearchInput = document.getElementById('pub-admin-search-input');
  if (pubSearchInput) {
    pubSearchInput.addEventListener('input', (e) => {
      pubSearchQuery = e.target.value.trim();
      pubCurrentPage = 1;
      renderPublicationsTable();
    });
  }


  // ================= 10. SEKME (TAB) GEÇİŞLERİ =================
  const navLinks = document.querySelectorAll('.sidebar-menu .menu-link[data-target]');
  const tabSections = document.querySelectorAll('.admin-tab-section');
  const pageTitle = document.getElementById('page-title');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const targetId = link.dataset.target;
      tabSections.forEach(sec => {
        sec.style.display = sec.id === targetId ? 'block' : 'none';
      });

      if (targetId === 'section-contacts') {
        pageTitle.textContent = 'Gelen İletişim & Danışmanlık Talepleri';
      } else if (targetId === 'section-materials') {
        pageTitle.textContent = 'Ders ve Eğitim Materyalleri Yönetimi';
      } else if (targetId === 'section-blog') {
        pageTitle.textContent = 'Blog ve Düşünce Yazıları Yönetimi';
      } else if (targetId === 'section-publications') {
        pageTitle.textContent = 'Akademik Yayınlar ve Makaleler Yönetimi';
      }
    });
  });

  // URL Hash kontrolü (#materials, #contacts veya #blog)
  if (window.location.hash === '#materials' || window.location.hash === '#section-materials') {
    const matNav = document.getElementById('nav-materials');
    if (matNav) matNav.click();
  } else if (window.location.hash === '#blog' || window.location.hash === '#section-blog') {
    const blogNav = document.getElementById('nav-blog');
    if (blogNav) blogNav.click();
  } else if (window.location.hash === '#blog-new') {
    const blogNav = document.getElementById('nav-blog');
    if (blogNav) blogNav.click();
    setTimeout(() => { openArticleModal(); }, 150);
  } else if (window.location.hash === '#publications' || window.location.hash === '#section-publications') {
    const pubNav = document.getElementById('nav-publications');
    if (pubNav) pubNav.click();
  } else if (window.location.hash === '#publications-new') {
    const pubNav = document.getElementById('nav-publications');
    if (pubNav) pubNav.click();
    setTimeout(() => { openPublicationModal(); }, 150);
  }

  // ESC Tuşu ile Modalları Kapat
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Esc') {
      closeDetailModal();
      closeSettings();
      closeCourseModal();
      closeMaterialModal();
      closeArticleModal();
    }
  });

  // ================= 11. YARDIMCI TOAST VE ESCAPE BİLEŞENLERİ =================
  function showToast(message, type = 'info') {
    const container = document.getElementById('admin-toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `admin-toast toast-${type}`;

    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';

    toast.innerHTML = `<i class="fas fa-${icon}"></i> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // İlk Doğrulamayı Başlat
  verifyAuthentication();
});

