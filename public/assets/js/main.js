/**



 * Prof. Dr. Cihan Çetinkaya - Web Platformu



 * Zarif Tema Yönetimi, Mobil Menü ve Filtreleme İşlevleri



 */







document.addEventListener('DOMContentLoaded', () => {



  // 1 & 2. Tema ve Navigasyon Fonksiyonu

function initNavAndTheme() {

  const themeToggle = document.getElementById('theme-toggle');

  const storedTheme = localStorage.getItem('cc_theme');

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;



  if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {

    document.documentElement.setAttribute('data-theme', 'dark');

    updateThemeIcon(true);

  } else {

    document.documentElement.setAttribute('data-theme', 'light');

    updateThemeIcon(false);

  }



  if (themeToggle && !themeToggle._bound) {

    themeToggle._bound = true;

    themeToggle.addEventListener('click', () => {

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      const newTheme = isDark ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);

      localStorage.setItem('cc_theme', newTheme);

      updateThemeIcon(!isDark);

    });

  }



  function updateThemeIcon(isDark) {

    if (!themeToggle) return;

    themeToggle.innerHTML = isDark

      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'

      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

    themeToggle.setAttribute('title', isDark ? 'Aydınlık moda geç' : 'Karanlık moda geç');

  }



  const mobileBtn = document.getElementById('mobile-btn');

  const navMenu = document.getElementById('nav-menu');



  if (mobileBtn && navMenu && !mobileBtn._bound) {

    mobileBtn._bound = true;

    mobileBtn.addEventListener('click', () => {

      const isOpen = navMenu.classList.toggle('active');

      mobileBtn.setAttribute('aria-expanded', isOpen);

    });



    document.querySelectorAll('.nav-item.has-dropdown').forEach(dropdownItem => {

      const toggleBtn = dropdownItem.querySelector('.dropdown-toggle-btn');

      if (toggleBtn && !toggleBtn._bound) {

        toggleBtn._bound = true;

        toggleBtn.addEventListener('click', (e) => {

          e.preventDefault();

          e.stopPropagation();

          document.querySelectorAll('.nav-item.has-dropdown').forEach(item => {

            if (item !== dropdownItem) item.classList.remove('mobile-open');

          });

          dropdownItem.classList.toggle('mobile-open');

        });

      }

    });



    document.querySelectorAll('.nav-item a').forEach(link => {

      if (!link._bound) {

        link._bound = true;

        link.addEventListener('click', () => {

          navMenu.classList.remove('active');

          document.querySelectorAll('.nav-item.has-dropdown').forEach(item => {

            item.classList.remove('mobile-open');

          });

        });

      }

    });

  }

}

  // Language Switcher Route Resolver

  const langSwitchBtn = document.getElementById('lang-switch-btn');

  if (langSwitchBtn) {

    const isEn = window.location.pathname.includes('/en/') || document.documentElement.getAttribute('lang') === 'en';

    const trToEn = {

      'index.html': 'index.html',

      '': 'index.html',

      '/': 'index.html',

      'hakkinda.html': 'about.html',

      'hakkinda': 'about.html',

      'yayinlar.html': 'publications.html',

      'yayinlar': 'publications.html',

      'ders-materyalleri.html': 'courses.html',

      'ders-materyalleri': 'courses.html',

      'faaliyetler.html': 'activities.html',

      'faaliyetler': 'activities.html',

      'galeri.html': 'gallery.html',

      'galeri': 'gallery.html',

      'yazilar.html': 'articles.html',

      'yazilar': 'articles.html',

      'iletisim.html': 'contact.html',

      'iletisim': 'contact.html',

      '404.html': '404.html',

      '404': '404.html'

    };



    const enToTr = {

      'index.html': 'index.html',

      '': 'index.html',

      '/': 'index.html',

      'about.html': 'hakkinda.html',

      'about': 'hakkinda.html',

      'publications.html': 'yayinlar.html',

      'publications': 'yayinlar.html',

      'courses.html': 'ders-materyalleri.html',

      'courses': 'ders-materyalleri.html',

      'activities.html': 'faaliyetler.html',

      'activities': 'faaliyetler.html',

      'gallery.html': 'galeri.html',

      'gallery': 'galeri.html',

      'articles.html': 'yazilar.html',

      'articles': 'yazilar.html',

      'contact.html': 'iletisim.html',

      'contact': 'iletisim.html',

      '404.html': '404.html',

      '404': '404.html'

    };



    const curFile = window.location.pathname.split('/').pop() || 'index.html';

    if (isEn) {

      const trTarget = enToTr[curFile] || 'index.html';

      langSwitchBtn.setAttribute('href', '../' + trTarget);

    } else {

      const enTarget = trToEn[curFile] || 'index.html';

      langSwitchBtn.setAttribute('href', 'en/' + enTarget);

    }

  }



  window.initNavAndTheme = initNavAndTheme;

initNavAndTheme();



  // 3. Akademik Yayınlar Sayfalama & Filtreleme (Her Sayfada 10 Yayın)

  const pubContainer = document.getElementById('pub-list-container');

  if (pubContainer) {

    let pubEntries = Array.from(pubContainer.querySelectorAll('.pub-entry'));

    const searchInput = document.getElementById('pub-search-input');

    const searchClear = document.getElementById('pub-search-clear');

    const filterBtns = document.querySelectorAll('.pub-filter-btn');

    const pageInfo = document.getElementById('pub-page-info');

    const paginationNav = document.getElementById('pub-pagination-nav');

    const emptyState = document.getElementById('pub-empty-state');



    const ITEMS_PER_PAGE = 10;

    let currentCategory = 'all';

    let currentSearchTerm = '';

    let currentPage = 1;



    function getFilteredEntries() {

      return pubEntries.filter(entry => {

        const categoryMatch = (currentCategory === 'all' || entry.dataset.category === currentCategory);

        if (!categoryMatch) return false;



        if (!currentSearchTerm) return true;

        const text = entry.textContent.toLowerCase();

        return text.includes(currentSearchTerm);

      });

    }



    function renderPage(page, scrollUp = false) {

      const filtered = getFilteredEntries();

      const totalItems = filtered.length;

      const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;



      if (page < 1) page = 1;

      if (page > totalPages) page = totalPages;

      currentPage = page;



      // Tüm yayınları önce gizle

      pubEntries.forEach(el => {

        el.style.display = 'none';

      });



      if (totalItems === 0) {

        if (emptyState) emptyState.style.display = 'block';

        if (pageInfo) pageInfo.textContent = '0 yayın bulundu';

        if (paginationNav) paginationNav.innerHTML = '';

        return;

      }



      if (emptyState) emptyState.style.display = 'none';



      // Seçili sayfanın 10 yayınını göster

      const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;

      const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, totalItems);



      for (let i = startIdx; i < endIdx; i++) {

        filtered[i].style.display = 'flex';

      }



      // Bilgi yazısını güncelle

      const catLabel = currentCategory === 'makale' ? 'Makale' : (currentCategory === 'bildiri' ? 'Bildiri' : 'Yayın');

      if (pageInfo) {

        pageInfo.textContent = `Sayfa ${currentPage} / ${totalPages}`;

      }



      // Sayfalama kontrollerini oluştur

      renderPaginationControls(totalPages);



      if (scrollUp) {

        const targetSec = document.getElementById('sec-articles-title');

        if (targetSec) {

          const rect = targetSec.getBoundingClientRect();

          window.scrollTo({

            top: window.pageYOffset + rect.top - 80,

            behavior: 'smooth'

          });

        }

      }

    }



    function renderPaginationControls(totalPages) {

      if (!paginationNav) return;

      paginationNav.innerHTML = '';



      if (totalPages <= 1) return;



      // Önceki Butonu

      const prevBtn = document.createElement('button');

      prevBtn.className = 'pub-page-btn';

      prevBtn.innerHTML = '<i class="fas fa-chevron-left" aria-hidden="true"></i>';

      prevBtn.title = 'Önceki Sayfa';

      prevBtn.setAttribute('aria-label', 'Önceki Sayfa');

      prevBtn.disabled = (currentPage === 1);

      prevBtn.addEventListener('click', () => renderPage(currentPage - 1, true));

      paginationNav.appendChild(prevBtn);



      // Sayfa Numaraları

      const pagesToShow = getPageNumbers(currentPage, totalPages);

      pagesToShow.forEach(p => {

        if (p === '...') {

          const dots = document.createElement('span');

          dots.className = 'pub-page-dots';

          dots.textContent = '...';

          dots.setAttribute('aria-hidden', 'true');

          paginationNav.appendChild(dots);

        } else {

          const pageBtn = document.createElement('button');

          pageBtn.className = 'pub-page-btn' + (p === currentPage ? ' active' : '');

          pageBtn.textContent = p;

          pageBtn.setAttribute('aria-label', `Sayfa ${p}`);

          if (p === currentPage) {

            pageBtn.setAttribute('aria-current', 'page');

          }

          pageBtn.addEventListener('click', () => renderPage(p, true));

          paginationNav.appendChild(pageBtn);

        }

      });



      // Sonraki Butonu

      const nextBtn = document.createElement('button');

      nextBtn.className = 'pub-page-btn';

      nextBtn.innerHTML = '<i class="fas fa-chevron-right" aria-hidden="true"></i>';

      nextBtn.title = 'Sonraki Sayfa';

      nextBtn.setAttribute('aria-label', 'Sonraki Sayfa');

      nextBtn.disabled = (currentPage === totalPages);

      nextBtn.addEventListener('click', () => renderPage(currentPage + 1, true));

      paginationNav.appendChild(nextBtn);

    }



    function getPageNumbers(current, total) {

      if (total <= 7) {

        return Array.from({ length: total }, (_, i) => i + 1);

      }

      const delta = 1;

      const range = [];

      for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) {

        range.push(i);

      }

      if (current - delta > 2) {

        range.unshift('...');

      }

      if (current + delta < total - 1) {

        range.push('...');

      }

      range.unshift(1);

      if (total > 1) {

        range.push(total);

      }

      return range;

    }



    // Filtreleme Butonları

    filterBtns.forEach(btn => {

      btn.addEventListener('click', () => {

        filterBtns.forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        currentCategory = btn.dataset.filter || 'all';

        renderPage(1, false);

      });

    });



    // Arama Kutusu

    if (searchInput) {

      searchInput.addEventListener('input', (e) => {

        currentSearchTerm = e.target.value.toLowerCase().trim();

        if (searchClear) {

          searchClear.style.display = currentSearchTerm ? 'block' : 'none';

        }

        renderPage(1, false);

      });

    }



    // Arama Temizleme

    if (searchClear) {

      searchClear.addEventListener('click', () => {

        if (searchInput) {

          searchInput.value = '';

          currentSearchTerm = '';

          searchClear.style.display = 'none';

          searchInput.focus();

        }

        renderPage(1, false);

      });

    }



        // Dinamik API Senkronizasyonu (Admin Paneli ile Canlı İletişim)
    async function syncDynamicPublications() {
      try {
        const res = await fetch('/api/publications');
        if (!res.ok) return;
        const data = await res.json();
        if (!data.success || !Array.isArray(data.publications) || data.publications.length === 0) return;

        const isEn = document.documentElement.lang === 'en' || window.location.pathname.includes('/en/');

        // Filter tablarındaki sayaçları güncelle
        const badgeAll = document.querySelector('.pub-filter-btn[data-filter="all"] .pub-count-badge');
        const badgeMak = document.querySelector('.pub-filter-btn[data-filter="makale"] .pub-count-badge');
        const badgeBil = document.querySelector('.pub-filter-btn[data-filter="bildiri"] .pub-count-badge');
        if (badgeAll) badgeAll.textContent = data.total || data.publications.length;
        if (badgeMak) badgeMak.textContent = data.makaleCount || data.publications.filter(p => p.category === 'makale').length;
        if (badgeBil) badgeBil.textContent = data.bildiriCount || data.publications.filter(p => p.category === 'bildiri').length;

        // pubContainer'ı dinamik olarak yeniden doldur
        pubContainer.innerHTML = '';
        data.publications.forEach((p, idx) => {
          const article = document.createElement('article');
          article.className = 'pub-entry';
          article.setAttribute('data-category', p.category || 'makale');
          article.setAttribute('data-year', String(p.year || '2024'));
          article.setAttribute('data-index', String(idx));

          const isMakale = p.category === 'makale';
          const typeText = isEn 
            ? (p.typeTagEn || (isMakale ? 'Original Article' : 'Conference Paper'))
            : (p.typeTag || (isMakale ? 'Özgün Makale' : 'Bildiri'));
          const typeIcon = isMakale ? 'fa-file-alt' : 'fa-microphone-alt';
          const scopeText = isEn
            ? (p.scopeEn || (p.scope === 'Ulusal' ? 'National' : 'International'))
            : (p.scope || 'Uluslararası');
          const titleText = isEn ? (p.titleEn || p.title) : p.title;
          const journalText = isEn ? (p.journalEn || p.journal) : p.journal;

          article.innerHTML = `
            <div class="pub-year-badge">${p.year || ''}</div>
            <div class="pub-details">
              <div class="pub-meta-top">
                <span class="pub-type-tag ${p.category}"><i class="fas ${typeIcon}" aria-hidden="true"></i> ${typeText}</span>
                ${p.indexPill ? `<span class="pub-index-pill"><i class="fas fa-award" aria-hidden="true"></i> ${p.indexPill}</span>` : ''}
                <span class="pub-scope-pill">&bull; ${scopeText}</span>
              </div>
              <h3 class="pub-title-text">${titleText}</h3>
              ${journalText ? `
                <div class="pub-journal">
                  <i class="fas fa-book-open" aria-hidden="true"></i>
                  <span>${journalText}</span>
                </div>` : ''}
              ${p.authors ? `
                <div class="pub-authors">
                  <i class="fas fa-feather-alt" aria-hidden="true"></i>
                  <span>${p.authors}</span>
                </div>` : ''}
            </div>
          `;
          pubContainer.appendChild(article);
        });

        // pubEntries listesini güncelle ve sayfayı çiz
        pubEntries = Array.from(pubContainer.querySelectorAll('.pub-entry'));
        renderPage(1, false);
      } catch (err) {
        // Çevrimdışı durumunda statik HTML korunur
      }
    }

    // İlk Yükleme
    renderPage(1, false);
    syncDynamicPublications();
  }









  // 4. İletişim Formu Bildirimi



  const contactForm = document.getElementById('academic-contact-form');



  const formStatus = document.getElementById('form-status');







  if (contactForm) {

    contactForm.addEventListener('submit', async (e) => {

      e.preventDefault();



      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const oldText = submitBtn.textContent;

      submitBtn.disabled = true;



      const isEn = (document.documentElement.lang || '').toLowerCase() === 'en';

      submitBtn.textContent = isEn ? 'Sending...' : 'İletiliyor...';



      const payload = {

        name: (document.getElementById('c-name') ? document.getElementById('c-name').value : '').trim(),

        email: (document.getElementById('c-email') ? document.getElementById('c-email').value : '').trim(),

        phone: (document.getElementById('c-phone') ? document.getElementById('c-phone').value : '').trim(),

        org: (document.getElementById('c-org') ? document.getElementById('c-org').value : '').trim(),

        topic: (document.getElementById('c-topic') ? document.getElementById('c-topic').value : '').trim(),

        message: (document.getElementById('c-msg') ? document.getElementById('c-msg').value : '').trim(),

        lang: isEn ? 'en' : 'tr'

      };



      try {

        const res = await fetch('/api/contact', {

          method: 'POST',

          headers: { 'Content-Type': 'application/json' },

          body: JSON.stringify(payload)

        });



        const data = await res.json();



        if (res.ok && data.success) {

          contactForm.reset();

          if (formStatus) {

            formStatus.style.display = 'block';

            formStatus.style.backgroundColor = '#ecfdf5';

            formStatus.style.borderColor = '#a7f3d0';

            formStatus.style.color = '#065f46';

            formStatus.innerHTML = isEn

              ? '<strong>Your inquiry has been sent successfully.</strong> We will get back to you shortly.'

              : '<strong>Mesajınız başarıyla iletildi.</strong> En kısa sürede geri dönüş sağlanacaktır.';

            setTimeout(() => { formStatus.style.display = 'none'; }, 6000);

          }

        } else {

          if (formStatus) {

            formStatus.style.display = 'block';

            formStatus.style.backgroundColor = '#fef2f2';

            formStatus.style.borderColor = '#fecaca';

            formStatus.style.color = '#991b1b';

            formStatus.innerHTML = `<strong>Hata:</strong> ${data.error || 'İletişim talebi gönderilemedi.'}`;

          }

        }

      } catch (err) {

        if (formStatus) {

          formStatus.style.display = 'block';

          formStatus.style.backgroundColor = '#fef2f2';

          formStatus.style.borderColor = '#fecaca';

          formStatus.style.color = '#991b1b';

          formStatus.innerHTML = isEn

            ? '<strong>Connection error.</strong> Please try again or reach out via email.'

            : '<strong>Bağlantı hatası:</strong> Lütfen tekrar deneyiniz veya doğrudan e-posta ile ulaşınız.';

        }

      } finally {

        submitBtn.disabled = false;

        submitBtn.textContent = oldText;

      }

    });

  }







  // 5. Şekilli Bento Fotoğraf Galerisi, Kategori Filtreleme & Lightbox



  const bentoGrid = document.getElementById('photo-gallery');



  const filterBtns = document.querySelectorAll('.gallery-filter-btn');



  const lightbox = document.getElementById('gallery-lightbox');







  if (bentoGrid) {



    const allItems = Array.from(bentoGrid.querySelectorAll('.bento-item, .photo-gallery-item'));







    // Filtreleme Fonksiyonu



    if (filterBtns.length > 0) {



      filterBtns.forEach(btn => {



        btn.addEventListener('click', () => {



          const filter = btn.dataset.filter;



          filterBtns.forEach(b => {



            b.classList.remove('active');



            b.setAttribute('aria-selected', 'false');



          });



          btn.classList.add('active');



          btn.setAttribute('aria-selected', 'true');







          allItems.forEach(item => {



            const cat = item.dataset.category;



            if (filter === 'all' || cat === filter) {



              item.classList.remove('is-hidden');



            } else {



              item.classList.add('is-hidden');



            }



          });



        });



      });



    }







    // Lightbox Entegrasyonu (Filtre duyarlı)



    if (lightbox) {



      const lightboxImg = document.getElementById('lightbox-img');



      const lightboxCounter = document.getElementById('lightbox-counter');



      const lightboxWrap = lightbox.querySelector('.lightbox-image-wrap');



      const closeBtn = lightbox.querySelector('.lightbox-close');



      const backdrop = lightbox.querySelector('.lightbox-backdrop');



      const prevBtn = lightbox.querySelector('.lightbox-prev');



      const nextBtn = lightbox.querySelector('.lightbox-next');







      let currentVisibleItems = [];



      let currentIndex = 0;







      function getVisibleItems() {



        return allItems.filter(item => !item.classList.contains('is-hidden'));



      }







      // Her fotoğrafın doğal en/boy oranına göre lightbox sahnesini ekrana maksimum ölçekte uyarlar



      function updateOptimalLightboxSize(sourceImg) {



        if (!sourceImg || !lightboxWrap) return;







        // Doğal piksel boyutları veya standart oran



        const nw = sourceImg.naturalWidth || 800;



        const nh = sourceImg.naturalHeight || 600;



        const aspect = nw / nh;







        // Görünür alan sınırları (ekran çözünürlüğüne dinamik duyarlı)



        const isMobile = window.innerWidth <= 640;



        const maxW = isMobile



          ? window.innerWidth * 0.94



          : Math.min(window.innerWidth * 0.86, 1280);



        const maxH = isMobile



          ? window.innerHeight * 0.78



          : Math.min(window.innerHeight * 0.82, 840);







        let targetW = maxW;



        let targetH = targetW / aspect;







        if (targetH > maxH) {



          targetH = maxH;



          targetW = targetH * aspect;



        }







        lightboxWrap.style.width = `${Math.round(targetW)}px`;



        lightboxWrap.style.height = `${Math.round(targetH)}px`;



      }







      allItems.forEach(item => {



        item.addEventListener('click', () => {



          currentVisibleItems = getVisibleItems();



          const targetIndex = currentVisibleItems.indexOf(item);



          if (targetIndex !== -1) {



            openLightbox(targetIndex);



          }



        });







        item.addEventListener('keydown', (e) => {



          if (e.key === 'Enter' || e.key === ' ') {



            e.preventDefault();



            currentVisibleItems = getVisibleItems();



            const targetIndex = currentVisibleItems.indexOf(item);



            if (targetIndex !== -1) {



              openLightbox(targetIndex);



            }



          }



        });



      });







      function openLightbox(index) {



        currentVisibleItems = getVisibleItems();



        if (index < 0 || index >= currentVisibleItems.length) return;



        currentIndex = index;



        if (lightboxWrap) lightboxWrap.classList.remove('is-zoomed');



        updateLightboxContent();



        lightbox.classList.add('active');



        lightbox.setAttribute('aria-hidden', 'false');



        document.body.style.overflow = 'hidden';



      }







      function closeLightbox() {



        lightbox.classList.remove('active');



        lightbox.setAttribute('aria-hidden', 'true');



        document.body.style.overflow = '';



        if (lightboxWrap) lightboxWrap.classList.remove('is-zoomed');



      }







      function showNext() {



        if (currentVisibleItems.length === 0) return;



        currentIndex = (currentIndex + 1) % currentVisibleItems.length;



        updateLightboxContent();



      }







      function showPrev() {



        if (currentVisibleItems.length === 0) return;



        currentIndex = (currentIndex - 1 + currentVisibleItems.length) % currentVisibleItems.length;



        updateLightboxContent();



      }







      function updateLightboxContent() {



        if (!currentVisibleItems[currentIndex]) return;



        const targetItem = currentVisibleItems[currentIndex];



        const img = targetItem.querySelector('img');



        if (!img) return;







        const src = img.getAttribute('src');



        const alt = img.getAttribute('alt') || 'Prof. Dr. Cihan Çetinkaya Fotoğraf Arşivi';







        if (lightboxWrap) {



          lightboxWrap.classList.remove('is-zoomed');



          // Küçük fotoğrafların da büyük ve net açılması için anında boyut optimizasyonu



          updateOptimalLightboxSize(img);



        }







        if (lightboxImg) {



          lightboxImg.classList.add('switching');



          setTimeout(() => {



            lightboxImg.src = src;



            lightboxImg.alt = alt;



            lightboxImg.classList.remove('switching');







            if (lightboxImg.complete && lightboxImg.naturalWidth) {



              updateOptimalLightboxSize(lightboxImg);



            } else {



              lightboxImg.onload = () => {



                updateOptimalLightboxSize(lightboxImg);



              };



            }



          }, 100);



        }







        if (lightboxCounter) {



          lightboxCounter.textContent = `${currentIndex + 1} / ${currentVisibleItems.length}`;



        }



      }







      // Tıklamayla detaylı yakınlaştırma (Zoom Toggle)



      if (lightboxWrap) {



        lightboxWrap.addEventListener('click', (e) => {



          e.stopPropagation();



          lightboxWrap.classList.toggle('is-zoomed');



        });



      }







      // Ekran boyutu değiştiğinde açık olan fotoğrafı yeniden ölçeklendir



      window.addEventListener('resize', () => {



        if (lightbox.classList.contains('active') && lightboxImg) {



          updateOptimalLightboxSize(lightboxImg);



        }



      });







      if (closeBtn) closeBtn.addEventListener('click', closeLightbox);



      if (backdrop) backdrop.addEventListener('click', closeLightbox);



      if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });



      if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });







      document.addEventListener('keydown', (e) => {



        if (!lightbox.classList.contains('active')) return;



        if (e.key === 'Escape') {



          closeLightbox();



        } else if (e.key === 'ArrowRight') {



          showNext();



        } else if (e.key === 'ArrowLeft') {



          showPrev();



        }



      });







      let touchStartX = 0;



      let touchEndX = 0;







      lightbox.addEventListener('touchstart', (e) => {



        touchStartX = e.changedTouches[0].screenX;



      }, { passive: true });







      lightbox.addEventListener('touchend', (e) => {



        touchEndX = e.changedTouches[0].screenX;



        const swipeDistance = touchEndX - touchStartX;



        if (Math.abs(swipeDistance) > 45) {



          if (swipeDistance < 0) {



            showNext();



          } else {



            showPrev();



          }



        }



      }, { passive: true });



    }



  }







  // 7. İnteraktif 3D Kitap Hareketi (Mouse Tracking & 3D Tilt)



  const tiltWraps = document.querySelectorAll('.book-cover-wrap[data-tilt="true"]');



  tiltWraps.forEach(wrap => {



    const book = wrap.querySelector('.book-3d');



    const shadow = wrap.querySelector('.book-shadow');



    if (!book) return;







    let isHovering = false;



    let targetRotY = -12;



    let targetRotX = 4;



    let currentRotY = -12;



    let currentRotX = 4;



    let animId = null;







    wrap.addEventListener('mouseenter', () => {



      isHovering = true;



      book.style.transition = 'none';



      if (shadow) shadow.style.transition = 'none';



      if (!animId) {



        animId = requestAnimationFrame(render);



      }



    });







    wrap.addEventListener('mousemove', (e) => {



      const rect = wrap.getBoundingClientRect();



      const x = (e.clientX - rect.left) / rect.width;



      const y = (e.clientY - rect.top) / rect.height;







      // Cursor soldayken sağa dönüp sırtı gösterir (+28deg)



      // Cursor sağdayken sola dönüp sayfaları gösterir (-38deg)



      targetRotY = (1 - x) * 66 - 38;



      targetRotX = (0.5 - y) * 16 + 4;



    });







    wrap.addEventListener('mouseleave', () => {



      isHovering = false;



      book.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';



      if (shadow) shadow.style.transition = 'all 0.65s cubic-bezier(0.16, 1, 0.3, 1)';



      book.style.transform = '';



      if (shadow) {



        shadow.style.transform = '';



        shadow.style.opacity = '';



      }



      if (animId) {



        cancelAnimationFrame(animId);



        animId = null;



      }



    });







    function render() {



      if (!isHovering) return;



      // Akıcı LERP animasyonu



      currentRotY += (targetRotY - currentRotY) * 0.12;



      currentRotX += (targetRotX - currentRotX) * 0.12;







      book.style.transform = `rotateY(${currentRotY.toFixed(2)}deg) rotateX(${currentRotX.toFixed(2)}deg) translateY(-8px)`;



      if (shadow) {



        const shadowShiftX = (-currentRotY * 0.5).toFixed(1);



        shadow.style.transform = `rotateX(75deg) translateX(${shadowShiftX}px) translateY(12px) scale(0.92)`;



        shadow.style.opacity = '0.55';



      }



      animId = requestAnimationFrame(render);



    }



  });







  // ==========================================================================

  // 8. İstatistik Sayaç ve Hareketli Giriş Animasyonu (Metrics Counter)

  const metricsSection = document.querySelector('.metrics-strip');

  if (metricsSection) {

    const metricItems = metricsSection.querySelectorAll('.metric-item');

    const metricNumbers = metricsSection.querySelectorAll('.metric-number');

    let hasAnimated = false;



    function runMetricsAnimation() {

      if (hasAnimated) return;

      hasAnimated = true;



      // 1. Kartları kademeli yukarı ve ekrana al

      metricItems.forEach(item => {

        item.classList.add('is-in-view');

      });



      // 2. Sayıları sıfırdan hedef sayıya akıcı saydır

      metricNumbers.forEach(el => {

        const target = parseInt(el.dataset.target, 10);

        const suffix = el.dataset.suffix || '';

        const staticText = el.dataset.text;



        // TBD için harf scramble / flip efekti

        if (staticText) {

          el.classList.add('metric-badge-special');

          let frame = 0;

          const totalFrames = 18;

          const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

          const interval = setInterval(() => {

            frame++;

            if (frame < totalFrames) {

              let scrambled = '';

              for (let i = 0; i < staticText.length; i++) {

                scrambled += chars[Math.floor(Math.random() * chars.length)];

              }

              el.innerHTML = scrambled;

            } else {

              clearInterval(interval);

              el.innerHTML = staticText;

              el.classList.add('pop-effect');

            }

          }, 50);

          return;

        }



        if (isNaN(target)) return;



        // Sayı animasyonu (Ease-Out Expo Curve)

        const duration = 1700; // ms

        const startTime = performance.now();



        function updateCounter(currentTime) {

          const elapsed = currentTime - startTime;

          const progress = Math.min(elapsed / duration, 1);

          // Easing formülü

          const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

          const currentVal = Math.floor(easeProgress * target);



          el.innerHTML = currentVal + '<span class="metric-suffix">' + suffix + '</span>';



          if (progress < 1) {

            requestAnimationFrame(updateCounter);

          } else {

            el.innerHTML = target + '<span class="metric-suffix">' + suffix + '</span>';

            el.classList.add('pop-effect');

          }

        }



        requestAnimationFrame(updateCounter);

      });

    }



    // IntersectionObserver ile sayfa açılışında / ekrana girildiğinde başlat

    if ('IntersectionObserver' in window) {

      const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            runMetricsAnimation();

            observer.unobserve(entry.target);

          }

        });

      }, { threshold: 0.1 });



      observer.observe(metricsSection);



      // Sayfa açıldığında zaten ekrandaysa veya yakınsa hızlı başlat

      const rect = metricsSection.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {

        setTimeout(runMetricsAnimation, 250);

      }

    } else {

      setTimeout(runMetricsAnimation, 300);

    }

  }



  // =========================================================================

  // Footer: Yasal Modallar (Gizlilik, KVKK, Kullanım Koşulları) ve Başa Dön

  // =========================================================================

  function closeAllLegalModals() {

    const activeModals = document.querySelectorAll('.legal-modal-overlay.active');

    activeModals.forEach(modal => {

      modal.classList.remove('active');

      modal.setAttribute('aria-hidden', 'true');

    });

    document.body.style.overflow = '';

  }



  // Delegated Click Event

  document.addEventListener('click', (e) => {

    // 1. Yasal Modal Açma Butonları

    const legalBtn = e.target.closest('.legal-link-trigger');

    if (legalBtn) {

      e.preventDefault();

      const targetId = legalBtn.getAttribute('data-modal');

      const targetModal = document.getElementById(targetId);

      if (targetModal) {

        closeAllLegalModals();

        targetModal.classList.add('active');

        targetModal.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

      }

      return;

    }



    // 2. Yasal Modal Kapatma Butonları (X ve Tamam butonu)

    const closeBtn = e.target.closest('.legal-modal-close, .legal-modal-ok-btn');

    if (closeBtn) {

      e.preventDefault();

      const modal = closeBtn.closest('.legal-modal-overlay');

      if (modal) {

        modal.classList.remove('active');

        modal.setAttribute('aria-hidden', 'true');

        document.body.style.overflow = '';

      }

      return;

    }



    // 3. Modal Dışına (Overlay) Tıklama ile Kapatma

    if (e.target.classList && e.target.classList.contains('legal-modal-overlay')) {

      e.target.classList.remove('active');

      e.target.setAttribute('aria-hidden', 'true');

      document.body.style.overflow = '';

      return;

    }



    // 4. Footer Başa Dön Butonu

    const backToTopBtn = e.target.closest('#footer-back-to-top');

    if (backToTopBtn) {

      e.preventDefault();

      window.scrollTo({

        top: 0,

        behavior: 'smooth'

      });

      return;

    }

  });



  // ESC Tuşu ile Modal Kapatma

  document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape' || e.key === 'Esc') {

      const activeModals = document.querySelectorAll('.legal-modal-overlay.active');

      if (activeModals.length > 0) {

        closeAllLegalModals();

      }

    }

  });



  // =========================================================================

  // Çerez Yönetimi ve Onay Bildirimi (Cookie Consent & Preferences)

  // =========================================================================

  const COOKIE_STORAGE_KEY = 'cc_cookie_consent_v1';



  function initCookieConsent() {

    const banner = document.getElementById('cookie-consent-banner');

    if (!banner) return;

    if (banner.dataset.cookieConsentBound === 'true') return;

    banner.dataset.cookieConsentBound = 'true';



    const savedConsent = localStorage.getItem(COOKIE_STORAGE_KEY);



    // Kullanıcı henüz bir seçim yapmamışsa, sayfa yüklendikten kısa süre sonra banner'ı aç

    if (!savedConsent) {

      setTimeout(() => {

        banner.classList.add('visible');

        banner.setAttribute('aria-hidden', 'false');

      }, 400);

    }



    function saveConsent(choices) {

      const data = {

        essential: true,

        analytics: Boolean(choices.analytics),

        choice: choices.choice || 'custom',

        date: new Date().toISOString()

      };

      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(data));



      // Banner'ı yumuşak geçişle kapat

      banner.classList.remove('visible');

      banner.setAttribute('aria-hidden', 'true');



      // Varsa açık olan çerez tercih modalını kapat

      const settingsModal = document.getElementById('modal-cookie-settings') || document.getElementById('modal-cookie-settings-en');

      if (settingsModal && settingsModal.classList.contains('active')) {

        closeAllLegalModals();

      }

    }



    // 1. Tümünü Kabul Et (Banner)

    const btnAcceptAll = banner.querySelector('#cookie-btn-accept-all');

    if (btnAcceptAll) {

      btnAcceptAll.addEventListener('click', (e) => {

        e.preventDefault();

        saveConsent({ analytics: true, choice: 'all' });

      });

    }



    // 2. Yalnızca Zorunlular (Banner)

    const btnNecessaryOnly = banner.querySelector('#cookie-btn-necessary-only');

    if (btnNecessaryOnly) {

      btnNecessaryOnly.addEventListener('click', (e) => {

        e.preventDefault();

        saveConsent({ analytics: false, choice: 'necessary' });

      });

    }



    // 3. Kapat (X) Butonu (Banner)

    const btnClose = banner.querySelector('#cookie-close-btn');

    if (btnClose) {

      btnClose.addEventListener('click', (e) => {

        e.preventDefault();

        saveConsent({ analytics: false, choice: 'dismissed' });

      });

    }



    // 4. Tercihleri Yönet Butonu (Banner -> Modalı Açar)

    const btnOpenSettings = banner.querySelector('#cookie-btn-open-settings');

    if (btnOpenSettings) {

      btnOpenSettings.addEventListener('click', (e) => {

        e.preventDefault();

        const isEn = document.documentElement.lang === 'en';

        const targetModalId = isEn ? 'modal-cookie-settings-en' : 'modal-cookie-settings';

        const targetModal = document.getElementById(targetModalId);

        if (targetModal) {

          closeAllLegalModals();

          targetModal.classList.add('active');

          targetModal.setAttribute('aria-hidden', 'false');

          document.body.style.overflow = 'hidden';

        }

      });

    }



    // 5. Tercihler Modalındaki Kaydet ve Kabul Butonları (Delegated)

    document.addEventListener('click', (e) => {

      const saveBtn = e.target.closest('#cookie-save-preferences-btn, #cookie-save-preferences-btn-en');

      if (saveBtn) {

        e.preventDefault();

        const toggle = document.querySelector('#cookie-toggle-analytics, #cookie-toggle-analytics-en');

        const analyticsAllowed = toggle ? toggle.checked : false;

        saveConsent({ analytics: analyticsAllowed, choice: 'custom' });

        return;

      }



      const acceptAllModalBtn = e.target.closest('#cookie-accept-all-modal-btn, #cookie-accept-all-modal-btn-en');

      if (acceptAllModalBtn) {

        e.preventDefault();

        saveConsent({ analytics: true, choice: 'all' });

        return;

      }

    });



    // Kayıtlı tercihi anahtar durumlarına yansıt

    function syncTogglesFromStorage() {

      const stored = localStorage.getItem(COOKIE_STORAGE_KEY);

      if (stored) {

        try {

          const parsed = JSON.parse(stored);

          const toggles = document.querySelectorAll('#cookie-toggle-analytics, #cookie-toggle-analytics-en');

          toggles.forEach(t => {

            t.checked = Boolean(parsed.analytics);

          });

        } catch (err) {}

      }

    }

    syncTogglesFromStorage();

  }



  window.initCookieConsent = initCookieConsent;

  initCookieConsent();



});



