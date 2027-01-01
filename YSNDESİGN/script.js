/**
 * YSNDESİGN - Ortak JavaScript Dosyası (script.js)
 * -------------------------------------------------
 * Tüm sayfalarda (index, projelerimiz, hakkimizda, iletisim, bizimle-calisin)
 * `<script src="script.js" defer></script>` ile yüklenir.
 * `defer` özelliği sayesinde HTML tamamen okunduktan sonra çalışır.
 *
 * IIFE (Immediately Invoked Function Expression) yapısı:
 * Tüm değişken ve fonksiyonları global kapsamdan (window) izole eder,
 * böylece başka kütüphanelerle isim çakışması yaşanmaz.
 */
(() => {
    // 'use strict': JavaScript'in katı modunu açar; tanımsız değişken gibi
    // sessiz hataları yakalayarak daha güvenli kod yazmamızı sağlar.
    'use strict';

    /**
     * PROJE VERİ KAYNAĞI (Tek Merkezli Veri - Single Source of Truth)
     * Eskiden projelerimiz.html içinde 6 ayrı modal (pencere) HTML'i vardı.
     * Artık tüm proje bilgileri burada bir nesne (object) içinde tutuluyor;
     * kullanıcı hangi karta tıklarsa tek bir modal bu verilerle dinamik dolduruluyor.
     */
    const PROJECTS = {
        'saas-panel': {
            title: 'SaaS Yönetim Paneli',
            category: 'Web Uygulaması',
            serviceKey: 'saas', // bizimle-calisin.html sayfasındaki <select> value değeri
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
            description: 'Karanlık ve aydınlık mod destekli, modüler bileşen yapısına sahip kapsamlı analitik yönetim paneli arayüzü.',
            tags: ['SaaS', 'Dashboard', 'Design System']
        },
        'eticaret': {
            title: 'E-Ticaret Platformu',
            category: 'UI/UX Tasarım',
            serviceKey: 'eticaret',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
            description: 'Yüksek dönüşüm odaklı ürün filtreleme, hızlı sepet akışı ve mobil öncelikli mağaza vitrini tasarımı.',
            tags: ['E-Ticaret', 'UX', 'Responsive']
        },
        'finans': {
            title: 'Finans Yönetim Paneli',
            category: 'Web Tasarım',
            serviceKey: 'saas',
            image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=800&q=80',
            description: 'Gelir-gider grafikleri, fatura takibi ve nakit akışı simülasyonu içeren finansal arayüz sistemi.',
            tags: ['Finans', 'Veri Görselleştirme', 'UI']
        },
        'mobil': {
            title: 'Kreatif Ajans & Mobil UI',
            category: 'Mobil Uygulama Arayüzü',
            serviceKey: 'mobil',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
            description: 'iOS ve Android uyumlu tasarım sistemi, bileşen kütüphanesi ve ekran geçiş prototipleri.',
            tags: ['iOS & Android', 'Prototip', 'UI Kit']
        },
        'api': {
            title: 'Geliştirici API Konsolu',
            category: 'SaaS ve Panel',
            serviceKey: 'saas',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
            description: 'API anahtar yönetimi, webhook kayıtları ve canlı kullanım metrikleri sunan koyu temalı geliştirici portalı.',
            tags: ['Developer Portal', 'Dark UI', 'API']
        },
        'ajans': {
            title: 'Kreatif Ajans Sitesi',
            category: 'Web Tasarım',
            serviceKey: 'web',
            image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
            description: 'Modern tipografi, akıcı sayfa yapısı ve arama motoru uyumlu semantik HTML5/CSS3 mimarisi.',
            tags: ['Web Tasarım', 'Semantik HTML', 'SEO']
        }
    };

    /**
     * 1. FOOTER YIL GÜNCELLEME
     * Tüm sayfalardaki `data-current-year` etiketini bulur ve
     * sistem tarihine göre güncel yılı (örn. 2026) otomatik yazar.
     */
    function initFooterYear() {
        const yearEl = document.querySelector('[data-current-year]');
        // Eleman bu sayfada varsa işlem yap (hata almamak için güvenli kontrol)
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }
    }

    /**
     * 2. PROJELER SAYFASI: KATEGORİ FİLTRELEME + DİNAMİK BOOTSTRAP MODAL
     * İki işi yönetir:
     * a) Kategori butonlarına tıklanınca sadece eşleşen proje kartlarını gösterir.
     * b) "Detayları Gör" butonuna tıklanınca tekil modal penceresini ilgili proje
     *    verileriyle doldurup açar.
     */
    function initProjectsPage() {
        // Filtre butonları (data-filter="tumu|web|saas|mobil")
        const filterButtons = document.querySelectorAll('[data-filter]');
        // Proje kartları (data-category="web|saas|mobil")
        const projectCards = document.querySelectorAll('[data-category]');
        // Görünen proje sayısını gösteren etiket (örn. "6 proje")
        const countEl = document.querySelector('[data-project-count]');

        // Sadece projelerimiz.html sayfasındaysak filtreleme kodunu çalıştır
        if (filterButtons.length && projectCards.length) {
            // Seçilen kategoriye göre kartları ve buton stillerini güncelleyen yardımcı fonksiyon
            const applyFilter = (category) => {
                let visibleCount = 0;

                // Aktif butonu görsel ve erişilebilirlik (aria-pressed) olarak işaretle
                filterButtons.forEach((btn) => {
                    const isActive = btn.dataset.filter === category;
                    btn.classList.toggle('aktif-filtre', isActive);
                    btn.setAttribute('aria-pressed', String(isActive));
                });

                // Her kartın kategorisini kontrol et; eşleşmeyenleri Bootstrap'in `d-none` sınıfıyla gizle
                projectCards.forEach((card) => {
                    const match = category === 'tumu' || card.dataset.category === category;
                    card.classList.toggle('d-none', !match);
                    if (match) visibleCount += 1;
                });

                // Görünen toplam proje sayısını ekranda güncelle
                if (countEl) {
                    countEl.textContent = `${visibleCount} proje`;
                }
            };

            // Her filtre butonuna tıklama (click) dinleyicisi ekle
            filterButtons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    const category = btn.dataset.filter;
                    applyFilter(category);

                    // Sayfayı yenilemeden URL'deki ?kategori= parametresini güncelle
                    // (Böylece kullanıcı linki kopyalarsa aynı filtre açık gelir)
                    const url = new URL(window.location.href);
                    if (category === 'tumu') {
                        url.searchParams.delete('kategori');
                    } else {
                        url.searchParams.set('kategori', category);
                    }
                    window.history.replaceState({}, '', url);
                });
            });

            // Sayfa ilk açıldığında URL'de ?kategori=... varsa (ör. anasayfadan gelindiyse)
            // o kategoriyi otomatik uygula; yoksa varsayılan olarak "tumu" göster
            const params = new URLSearchParams(window.location.search);
            const initialCategory = params.get('kategori');
            const validCategories = ['tumu', 'web', 'saas', 'mobil'];
            applyFilter(validCategories.includes(initialCategory) ? initialCategory : 'tumu');
        }

        // Bootstrap Modal elemanını bul; yoksa veya Bootstrap JS yüklenmediyse çık
        const modalEl = document.getElementById('projeDetayModal');
        if (!modalEl || typeof bootstrap === 'undefined') return;

        // Bootstrap'in hazır Modal sınıfından bir örnek (instance) oluştur
        // Escape tuşu, dışarı tıklama ve erişilebilirlik otomatik sağlanır
        const detailModal = new bootstrap.Modal(modalEl);

        // Modal içinde dinamik olarak doldurulacak alt elemanları bir kez seç (performans)
        const modalTitle = modalEl.querySelector('[data-modal-title]');
        const modalCategory = modalEl.querySelector('[data-modal-category]');
        const modalImage = modalEl.querySelector('[data-modal-image]');
        const modalDescription = modalEl.querySelector('[data-modal-description]');
        const modalTags = modalEl.querySelector('[data-modal-tags]');
        const modalCta = modalEl.querySelector('[data-modal-cta]');

        // Tüm "Detayları Gör" butonlarına tıklama olayı bağla
        document.querySelectorAll('[data-project-id]').forEach((trigger) => {
            trigger.addEventListener('click', () => {
                // Butonun üzerindeki data-project-id değerini oku ve PROJECTS içinden bul
                const id = trigger.dataset.projectId;
                const project = PROJECTS[id];
                if (!project) return;

                // Modal metin ve görsel alanlarını seçili proje bilgileriyle doldur
                modalTitle.textContent = project.title;
                modalCategory.textContent = project.category;
                modalImage.src = project.image;
                modalImage.alt = project.title;
                modalDescription.textContent = project.description;

                // Önceki projeden kalan etiketleri temizle, yeni etiketleri (badge) oluştur
                modalTags.innerHTML = '';
                project.tags.forEach((tag) => {
                    const badge = document.createElement('span');
                    badge.className = 'badge text-bg-light border text-secondary fw-medium';
                    badge.textContent = tag;
                    modalTags.appendChild(badge);
                });

                // "Benzer Proje İste" linkine hizmet ve proje adını URL parametresi olarak ekle
                // encodeURIComponent: Türkçe karakter ve boşlukları URL-güvenli hale getirir
                modalCta.href = `bizimle-calisin.html?hizmet=${encodeURIComponent(project.serviceKey)}&proje=${encodeURIComponent(project.title)}`;

                // Hazırlanan modalı ekranda aç
                detailModal.show();
            });
        });
    }

    /**
     * 3. İLETİŞİM SAYFASI: CANLI ÇALIŞMA DURUMU ROZETİ
     * Kullanıcının bilgisayarındaki gün ve saate bakarak ofisin
     * hafta içi 09:00 - 18:00 arasında "Şu an açık" / "Şu an kapalı" olduğunu gösterir.
     */
    function initStudioStatus() {
        const statusEl = document.querySelector('[data-studio-status]');
        if (!statusEl) return;

        const now = new Date();
        const day = now.getDay(); // 0: Pazar, 1: Pazartesi ... 5: Cuma, 6: Cumartesi
        const hour = now.getHours(); // 0 - 23 arası saat
        const isWeekday = day >= 1 && day <= 5;
        const isOpen = isWeekday && hour >= 9 && hour < 18;

        // Duruma göre rozet metnini ve Bootstrap renk sınıfını belirle
        statusEl.textContent = isOpen ? 'Şu an açık' : 'Şu an kapalı';
        statusEl.className = isOpen
            ? 'badge rounded-pill text-bg-success-subtle text-success-emphasis border border-success-subtle mt-2'
            : 'badge rounded-pill text-bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle mt-2';
    }

    /**
     * 4. İLETİŞİM SAYFASI: TEK TIKLA PANOYA KOPYALAMA
     * `data-copy` özelliği olan butonlara tıklandığında ilgili telefon veya
     * e-posta metnini kullanıcının panosuna (clipboard) kopyalar ve ikonu geçici olarak
     * yeşil onay işaretine (bi-check2) çevirir.
     */
    function initCopyButtons() {
        document.querySelectorAll('[data-copy]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const text = btn.dataset.copy;
                const icon = btn.querySelector('i');
                try {
                    // Modern tarayıcı Clipboard API (asenkron olduğu için await kullanılır)
                    await navigator.clipboard.writeText(text);
                    const originalTitle = btn.getAttribute('title') || '';
                    btn.setAttribute('title', 'Kopyalandı');
                    if (icon) {
                        icon.className = 'bi bi-check2 text-success';
                    }
                    // 1.8 saniye sonra ikonu ve başlığı eski haline getir
                    setTimeout(() => {
                        btn.setAttribute('title', originalTitle);
                        if (icon) {
                            icon.className = 'bi bi-copy';
                        }
                    }, 1800);
                } catch {
                    // Tarayıcı izin vermezse (örn. güvensiz bağlam) sessizce bilgi ver
                    btn.setAttribute('title', 'Kopyalanamadı');
                }
            });
        });
    }

    /**
     * 5. FORM YÖNETİMİ (iletisim.html & bizimle-calisin.html)
     * a) projelerimiz.html'den gelindiyse URL parametrelerini okuyup hizmet türünü
     *    ve proje detay metnini otomatik doldurur.
     * b) Form gönderimini yakalar (sayfa yenilenmesini engeller), doğrulama yapar
     *    ve kullanıcıya gönderim/onay geri bildirimi gösterir.
     */
    function initForms() {
        // URL'deki sorgu parametrelerini oku (?hizmet=saas&proje=...)
        const params = new URLSearchParams(window.location.search);
        const serviceParam = params.get('hizmet');
        const projectParam = params.get('proje');

        // Hizmet türü <select> kutusu varsa ve parametre geçerliyse otomatik seç
        const serviceSelect = document.querySelector('select[name="hizmet_turu"]');
        if (serviceSelect && serviceParam) {
            const optionExists = Array.from(serviceSelect.options).some((opt) => opt.value === serviceParam);
            if (optionExists) {
                serviceSelect.value = serviceParam;
            }
        }

        // Proje detay alanı boşsa ve proje adı geldiyse hazır taslak cümle yaz
        const detailTextarea = document.querySelector('textarea[name="proje_detay"]');
        if (detailTextarea && projectParam && !detailTextarea.value.trim()) {
            detailTextarea.value = `"${projectParam}" benzeri bir proje hakkında teklif almak istiyorum.`;
        }

        // data-js-form özelliği olan tüm formlara doğrulama ve gönderim mantığını bağla
        document.querySelectorAll('form[data-js-form]').forEach((form) => {
            const feedbackEl = form.querySelector('[data-form-feedback]');
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

            // Tarayıcının varsayılan balon uyarılarını kapat; Bootstrap stilini kullanacağız
            form.setAttribute('novalidate', 'novalidate');

            form.addEventListener('submit', (event) => {
                // Formun sayfayı yenileyerek action="#" adresine gitmesini engelle
                event.preventDefault();

                // HTML5 doğrulama kuralları (required, type="email" vb.) sağlanmıyorsa hata göster
                if (!form.checkValidity()) {
                    form.classList.add('was-validated');
                    if (feedbackEl) {
                        feedbackEl.className = 'alert alert-danger py-2 px-3 small mb-0';
                        feedbackEl.textContent = 'Lütfen zorunlu alanları eksiksiz ve doğru doldurun.';
                        feedbackEl.classList.remove('d-none');
                    }
                    return;
                }

                // Geçerli form: butonu geçici olarak kilitle ve yükleniyor spinner'ı göster
                form.classList.add('was-validated');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span> Gönderiliyor...';
                }

                const formType = form.dataset.jsForm;
                const nameInput = form.querySelector('input[name="ad_soyad"], input[name="musteri_adi"]');
                const senderName = nameInput ? nameInput.value.trim() : '';

                // Backend olmadığı için 450ms'lik gerçekçi gönderim simülasyonu
                setTimeout(() => {
                    if (feedbackEl) {
                        feedbackEl.className = 'alert alert-success py-2 px-3 small mb-0';
                        feedbackEl.textContent =
                            formType === 'teklif'
                                ? `Teşekkürler${senderName ? `, ${senderName}` : ''}. Proje talebiniz alındı; en kısa sürede dönüş yapacağız.`
                                : `Teşekkürler${senderName ? `, ${senderName}` : ''}. Mesajınız başarıyla iletildi.`;
                        feedbackEl.classList.remove('d-none');
                    }

                    // Form alanlarını ve doğrulama çerçevelerini temizle, butonu eski haline getir
                    form.reset();
                    form.classList.remove('was-validated');

                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;
                    }
                }, 450);
            });
        });
    }

    /**
     * BAŞLATICI (Entry Point)
     * HTML belgesi tamamen ayrıştırıldığında (DOM hazır olduğunda)
     * yukarıdaki tüm modülleri sırayla başlatır.
     */
    document.addEventListener('DOMContentLoaded', () => {
        initFooterYear();
        initProjectsPage();
        initStudioStatus();
        initCopyButtons();
        initForms();
    });
})();
