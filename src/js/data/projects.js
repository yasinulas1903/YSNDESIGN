/**
 * YSNDESİGN — Gerçek Vaka Çalışmaları Veri Kaynağı
 * Stok fotoğraf yerine her ürünün mimarisini anlatan teknik SVG diyagramları içerir.
 */

export const PROJECT_CATEGORIES = [
  { id: 'tumu', label: 'Tüm Disiplinler' },
  { id: 'web-platform', label: 'Web & Dönüşüm Platformu' },
  { id: 'saas-arac', label: 'SaaS & Üretkenlik Araçları' },
  { id: 'etkilesim-deneyim', label: 'Etkileşim & Arayüz Mühendisliği' }
];

export const PROJECTS = [
  {
    id: 'tesisatci-yetis-usta',
    code: 'VAKA-01',
    title: 'Tesisatçı Yetiş Usta',
    subtitle: 'Acil Saha Hizmetleri İçin Yüksek Dönüşümlü Yerel Hizmet Mimarisi',
    category: 'web-platform',
    categoryLabel: 'Web & Dönüşüm Platformu',
    year: '2026',
    layout: 'case-card--featured',
    serviceParam: 'mimari-web',
    summary:
      'Kriz anında saniyeler içinde karar veren mobil kullanıcılar için sıfır çerçeve şişkinliğiyle kurgulanan, yerel SEO ve tek dokunuşla çağrı dönüşümü odaklı servis platformu.',
    problem:
      'Acil su kaçağı ve tesisat arızası yaşayan kullanıcılar yavaş açılan, karmaşık formlarla dolu şablon sitelerden ilk 3 saniyede çıkıyordu. Düşük kaliteli ağ bağlantılarında bile anında yüklenen ve güven veren bir bilgi mimarisi gerekiyordu.',
    solution:
      'Kritik CSS ayrıştırması, semantik HTML5 servis şemaları (LocalBusiness & Service Schema) ve başparmak erişim bölgesine sabitlenmiş sıfır gecikmeli çağrı/WhatsApp eylem çubuğu ile sürtünmesiz bir acil müdahale deneyimi inşa edildi.',
    metrics: [
      { num: '0.8sn', lbl: 'LCP İlk Boyama' },
      { num: '99/100', lbl: 'Lighthouse Performans' },
      { num: 'CLS 0.00', lbl: 'Görsel Kayma Skoru' }
    ],
    tags: ['Semantik HTML5', 'Modern CSS Grid', 'Schema.org SEO', 'Vanilla JS', 'CWV Optimizasyonu'],
    archHighlights: [
      'Bölge ve arıza tipine göre ayrıştırılmış semantik açılış rotaları ile organik yerel arama görünürlüğü.',
      'Mobil başparmak ergonomisine göre konumlandırılmış, CLS üretmeyen sabit acil çağrı kontrol katmanı.',
      'Harici ağır UI kütüphaneleri kullanılmadan 38 KB altında tutulan toplam kritik ilk yükleme paketi.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tesisatçı Yetiş Usta dönüşüm ve hız mimarisi diyagramı">
        <rect width="560" height="320" fill="#141412"/>
        <g stroke="#262522" stroke-width="1">
          <path d="M0 40H560M0 80H560M0 120H560M0 160H560M0 200H560M0 240H560M0 280H560"/>
          <path d="M70 0V320M140 0V320M210 0V320M280 0V320M350 0V320M420 0V320M490 0V320"/>
        </g>
        <rect x="28" y="28" width="220" height="264" rx="4" fill="#1B1A18" stroke="#3A3833"/>
        <rect x="44" y="46" width="84" height="10" fill="#B9D938"/>
        <text x="136" y="55" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">MOBİL İLK YÜKLEME</text>
        <rect x="44" y="70" width="188" height="44" fill="#121210" stroke="#2F2D29"/>
        <text x="56" y="88" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">7/24 Acil Saha Müdahalesi</text>
        <text x="56" y="104" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">LCP: 810ms · 3G Uyumlu</text>
        <rect x="44" y="128" width="90" height="58" fill="#151513" stroke="#2F2D29"/>
        <rect x="142" y="128" width="90" height="58" fill="#151513" stroke="#2F2D29"/>
        <text x="54" y="150" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="9">TERMAL TESPİT</text>
        <text x="54" y="170" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">30 DK</text>
        <text x="152" y="150" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="9">ŞEMA YAPISI</text>
        <text x="152" y="170" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">JSON-LD</text>
        <rect x="44" y="236" width="188" height="38" rx="3" fill="#B9D938"/>
        <text x="72" y="259" fill="#0E0E0D" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">TEK DOKUNUŞ ACİL ÇAĞRI</text>
        <path d="M248 160H302" stroke="#B9D938" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="302" cy="160" r="4" fill="#B9D938"/>
        <rect x="306" y="44" width="226" height="102" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="322" y="68" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">CORE WEB VITALS TELEMETRİSİ</text>
        <rect x="322" y="84" width="194" height="8" fill="#2A2824"/>
        <rect x="322" y="84" width="190" height="8" fill="#B9D938"/>
        <text x="322" y="112" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="11">Paket Boyutu: 36.4 KB (gzip)</text>
        <text x="322" y="130" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="10">● Sıfır Harici Runtime Bağımlılığı</text>
        <rect x="306" y="168" width="226" height="108" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="322" y="192" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">DÖNÜŞÜM HUNİSİ AKIŞI</text>
        <polyline points="322,250 368,236 416,214 468,198 512,188" stroke="#B9D938" stroke-width="2.5" fill="none"/>
        <circle cx="416" cy="214" r="3.5" fill="#F5F2EB"/>
        <circle cx="512" cy="188" r="4.5" fill="#B9D938"/>
        <text x="322" y="266" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="10">Arama -> Bölge Doğrulama -> Çağrı</text>
      </svg>
    `
  },
  {
    id: 'vision-pdf',
    code: 'VAKA-02',
    title: 'VisionPDF',
    subtitle: 'Tarayıcı İçi Gizlilik Öncelikli PDF & Belge İşleme Çalışma Alanı',
    category: 'saas-arac',
    categoryLabel: 'SaaS & Üretkenlik Araçları',
    year: '2026',
    layout: 'case-card--wide',
    serviceParam: 'saas-urun',
    summary:
      'Hassas kurumsal belgeleri hiçbir uzak sunucuya yüklemeden doğrudan istemci belleğinde birleştiren, ayıran ve dönüştüren WebAssembly/Worker destekli üretkenlik uygulaması.',
    problem:
      'Bulut tabanlı klasik PDF araçları gizli sözleşme ve finans belgelerinin üçüncü taraf sunuculara yüklenmesini zorunlu kılıyor, büyük dosyalarda hem gizlilik riski hem de yükleme darboğazı yaratıyordu.',
    solution:
      'Dosya tamponlarını (ArrayBuffer) doğrudan tarayıcı içinde işleyen izole boru hattı kuruldu. Ana arayüz iş parçacığını kilitlemeyen asenkron işlem kuyruğu ve sürükle-bırak sayfa sıralama matrisi tasarlandı.',
    metrics: [
      { num: '%100', lbl: 'Yerel İstemci İşleme' },
      { num: '0 Bayt', lbl: 'Sunucu Veri Sızıntısı' },
      { num: '60 FPS', lbl: 'Sayfa Önizleme Akışı' }
    ],
    tags: ['İstemci Mimarisi', 'ArrayBuffer & Blob API', 'Web Workers', 'Tasarım Sistemi', 'Erişilebilir Sürükle-Bırak'],
    archHighlights: [
      'Sıfır sunucu transferi ilkesiyle KVKK ve kurumsal veri mahremiyeti standartlarına doğal uyumluluk.',
      'Çok sayfalı PDF belgelerinde anlık küçük resim (thumbnail) üretimi ve klavye destekli sayfa yeniden dizilimi.',
      'İşlem ilerleme durumunu milisaniye bazında raporlayan deterministik durum çubuğu ve bellek temizleme döngüsü.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VisionPDF istemci taraflı belge işleme boru hattı">
        <rect width="560" height="320" fill="#141412"/>
        <g stroke="#242320" stroke-width="1">
          <path d="M0 64H560M0 128H560M0 192H560M0 256H560"/>
          <path d="M112 0V320M224 0V320M336 0V320M448 0V320"/>
        </g>
        <rect x="28" y="44" width="136" height="232" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="42" y="68" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">GİRDİ TAMPONU</text>
        <rect x="42" y="84" width="108" height="48" fill="#121210" stroke="#B9D938"/>
        <text x="52" y="106" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="10">sozlesme_v4.pdf</text>
        <text x="52" y="121" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="9">14.2 MB · YEREL</text>
        <rect x="42" y="144" width="108" height="48" fill="#121210" stroke="#34322E"/>
        <text x="52" y="166" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="10">ek_rapor.pdf</text>
        <text x="52" y="181" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="9">6.8 MB · YEREL</text>
        <rect x="42" y="212" width="108" height="44" fill="#172312" stroke="#5A6F11"/>
        <text x="52" y="232" fill="#CEE863" font-family="JetBrains Mono, monospace" font-size="9">AĞ ÇIKIŞI: KAPALI</text>
        <text x="52" y="246" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="9">Sandbox İzole</text>

        <path d="M164 160H208" stroke="#B9D938" stroke-width="2"/>
        <rect x="208" y="72" width="152" height="176" rx="3" fill="#1B1A18" stroke="#B9D938"/>
        <text x="224" y="96" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">WEB WORKER MOTORU</text>
        <rect x="224" y="112" width="54" height="64" fill="#121210" stroke="#3A3833"/>
        <rect x="288" y="112" width="54" height="64" fill="#121210" stroke="#B9D938"/>
        <text x="238" y="148" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="11">S.01</text>
        <text x="302" y="148" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="11">S.02</text>
        <text x="224" y="204" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="10">AST Sayfa Ağacı Birleşimi</text>
        <rect x="224" y="218" width="120" height="6" fill="#B9D938"/>

        <path d="M360 160H402" stroke="#B9D938" stroke-width="2"/>
        <rect x="402" y="88" width="130" height="144" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="416" y="114" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">ÇIKTI BLOB</text>
        <text x="416" y="146" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">0ms Yükleme</text>
        <text x="416" y="168" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="10">SHA-256 Doğrulandı</text>
        <rect x="416" y="190" width="102" height="26" rx="2" fill="#B9D938"/>
        <text x="430" y="207" fill="#0E0E0D" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">BELGEYİ İNDİR</text>
      </svg>
    `
  },
  {
    id: 'hepbi-biryerde',
    code: 'VAKA-03',
    title: 'Hepbi Biryerde',
    subtitle: 'Çok Kategorili Dijital Keşif Dizini ve Ölçeklenebilir Taksonomi',
    category: 'web-platform',
    categoryLabel: 'Web & Dönüşüm Platformu',
    year: '2025',
    layout: 'case-card--narrow',
    serviceParam: 'tasarim-sistemi',
    summary:
      'Farklı dikeylerdeki içerik, mekan ve dijital kaynakları tek bir tutarlı bilgi mimarisinde toplayan modüler keşif ve dizin platformu.',
    problem:
      'Çok sayıda farklı veri tipini aynı arayüzde listelemek genellikle görsel gürültüye ve tutarsız kart yüksekliklerine yol açarak kullanıcının aradığı kaynağa ulaşmasını zorlaştırıyordu.',
    solution:
      'Katı tipografik hiyerarşi, atomik kart bileşenleri ve anlık kategori daraltma çipleriyle yüzlerce kaydı bilişsel yük oluşturmadan taramayı sağlayan editoryal dizin sistemi geliştirildi.',
    metrics: [
      { num: '12+', lbl: 'Modüler Kategori Şeması' },
      { num: '<45ms', lbl: 'İstemci Filtre Yanıtı' },
      { num: 'AA+', lbl: 'Kontrast & Okunabilirlik' }
    ],
    tags: ['Bilgi Mimarisi', 'Tasarım Tokenları', 'Modüler Dizin', 'Responsive Grid'],
    archHighlights: [
      'Farklı uzunluktaki meta verilerde dahi hizası bozulmayan CSS Subgrid ve esnek kart iskeleti.',
      'Klavye ile tam gezilebilir kategori sekme çubuğu ve odak kaybı yaşatmayan canlı sonuç sayacı.',
      'Yeni dikey kategorilerin kod tekrarı olmadan yalnızca veri şeması tanımlanarak sisteme eklenebilmesi.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hepbi Biryerde taksonomi ve dizin mimarisi">
        <rect width="560" height="320" fill="#141412"/>
        <rect x="32" y="32" width="496" height="44" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <rect x="46" y="44" width="76" height="20" rx="2" fill="#B9D938"/>
        <text x="58" y="58" fill="#0E0E0D" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TÜM DİZİN</text>
        <rect x="132" y="44" width="82" height="20" rx="2" fill="#121210" stroke="#34322E"/>
        <rect x="224" y="44" width="82" height="20" rx="2" fill="#121210" stroke="#34322E"/>
        <text x="410" y="58" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">TAKSONOMİ v2.4</text>

        <rect x="32" y="96" width="154" height="192" rx="3" fill="#1B1A18" stroke="#B9D938"/>
        <text x="48" y="122" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">DÜĞÜM · 01</text>
        <rect x="48" y="136" width="122" height="10" fill="#F5F2EB"/>
        <rect x="48" y="154" width="90" height="8" fill="#6B665E"/>
        <line x1="48" y1="242" x2="170" y2="242" stroke="#2F2D29"/>
        <text x="48" y="266" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="10">Şema Doğrulandı</text>

        <rect x="203" y="96" width="154" height="192" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="219" y="122" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">DÜĞÜM · 02</text>
        <rect x="219" y="136" width="122" height="10" fill="#F5F2EB"/>
        <rect x="219" y="154" width="104" height="8" fill="#6B665E"/>
        <line x1="219" y1="242" x2="341" y2="242" stroke="#2F2D29"/>
        <text x="219" y="266" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="10">İndeks Hazır</text>

        <rect x="374" y="96" width="154" height="192" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="390" y="122" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">DÜĞÜM · 03</text>
        <rect x="390" y="136" width="122" height="10" fill="#F5F2EB"/>
        <rect x="390" y="154" width="76" height="8" fill="#6B665E"/>
        <line x1="390" y1="242" x2="512" y2="242" stroke="#2F2D29"/>
        <text x="390" y="266" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">42ms Sorgu</text>
      </svg>
    `
  },
  {
    id: 'kanban-gorev-yoneticisi',
    code: 'VAKA-04',
    title: 'Kanban Görev Yöneticisi',
    subtitle: 'Deterministik Durum Makinesi Tabanlı Sprint ve İş Akışı Panosu',
    category: 'saas-arac',
    categoryLabel: 'SaaS & Üretkenlik Araçları',
    year: '2025',
    layout: 'case-card--narrow',
    serviceParam: 'saas-urun',
    summary:
      'Mühendislik ve tasarım ekiplerinin sprint akışlarını sıfır gecikmeyle yönetmesi için geliştirilen, klavye öncelikli ve çevrimdışı kalıcılığa sahip görev panosu.',
    problem:
      'Ağır kurumsal proje yönetim araçlarında tek bir kartı sütunlar arasında taşımak bile çoklu ağ istekleri ve karmaşık modal pencereler yüzünden odak bölünmesine neden oluyordu.',
    solution:
      'Tek yönlü veri akışı (unidirectional state store), anlık yerel depolama senkronizasyonu ve hem sürükle-bırak hem de klavye kısayollarıyla çalışan erişilebilir sütun geçiş mimarisi kurgulandı.',
    metrics: [
      { num: '<16ms', lbl: 'Durum Güncelleme Süresi' },
      { num: '%100', lbl: 'Klavye ile Kontrol' },
      { num: 'Çevrimdışı', lbl: 'Kalıcı Yerel Depolama' }
    ],
    tags: ['State Machine', 'Drag & Drop API', 'ARIA Erişilebilirlik', 'LocalStorage Sync'],
    archHighlights: [
      'Bozuk veri durumlarını engelleyen şema doğrulamalı JSON durum katmanı ve dışa/içe aktarım yapısı.',
      'Yalnızca fareye bağımlı kalmayan, ekran okuyucu anonslarıyla desteklenen sütunlar arası görev aktarımı.',
      'Öncelik, etiket ve WIP (Work-in-Progress) limitlerini görsel gürültü yaratmadan gösteren teknik kart tasarımı.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kanban Görev Yöneticisi durum makinesi sütunları">
        <rect width="560" height="320" fill="#141412"/>
        <rect x="26" y="34" width="158" height="252" rx="3" fill="#1A1917" stroke="#34322E"/>
        <text x="40" y="58" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">BACKLOG [04]</text>
        <rect x="40" y="74" width="130" height="58" fill="#121210" stroke="#2F2D29"/>
        <rect x="50" y="86" width="44" height="6" fill="#6B665E"/>
        <rect x="50" y="100" width="96" height="8" fill="#C9C4B9"/>
        <rect x="40" y="144" width="130" height="58" fill="#121210" stroke="#2F2D29"/>
        <rect x="50" y="156" width="52" height="6" fill="#6B665E"/>
        <rect x="50" y="170" width="84" height="8" fill="#C9C4B9"/>

        <rect x="201" y="34" width="158" height="252" rx="3" fill="#1A1917" stroke="#B9D938"/>
        <text x="215" y="58" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">AKTİF SPRİNT [02]</text>
        <rect x="215" y="74" width="130" height="72" fill="#121210" stroke="#B9D938"/>
        <text x="225" y="94" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="9">WIP · YÜKSEK ÖNCELİK</text>
        <text x="225" y="114" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">Token Mimarisi v2</text>
        <text x="225" y="132" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="9">State: IN_PROGRESS</text>

        <rect x="376" y="34" width="158" height="252" rx="3" fill="#1A1917" stroke="#34322E"/>
        <text x="390" y="58" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="10">TAMAMLANDI [09]</text>
        <rect x="390" y="74" width="130" height="58" fill="#121210" stroke="#156845"/>
        <text x="400" y="96" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9">✓ DOĞRULANDI</text>
        <rect x="400" y="108" width="94" height="8" fill="#F5F2EB"/>

        <path d="M170 110C188 110 192 110 212 110" stroke="#B9D938" stroke-width="2"/>
        <path d="M345 110C362 110 368 110 388 110" stroke="#34D399" stroke-width="2" stroke-dasharray="3 3"/>
      </svg>
    `
  },
  {
    id: 'akilli-ilan-filtre',
    code: 'VAKA-05',
    title: 'Akıllı İlan Filtresi',
    subtitle: 'Çok Boyutlu Parametrik Sorgu Motoru ve URL Senkronizasyonlu Arayüz',
    category: 'saas-arac',
    categoryLabel: 'SaaS & Üretkenlik Araçları',
    year: '2026',
    layout: 'case-card--wide',
    serviceParam: 'performans-denetim',
    summary:
      'Binlerce veri satırı üzerinde fiyat aralığı, konum, teknik özellik ve sıralama kriterlerini sayfa yenilemeden milisaniyeler içinde kesiştiren parametrik arama arayüzü.',
    problem:
      'Çok kriterli ilan platformlarında her filtre seçiminde yaşanan tam sayfa yenilemeleri, kaybolan URL paylaşılabilirliği ve sıçrayan liste kartları kullanıcıların arama akışını bozuyordu.',
    solution:
      'History API (`URLSearchParams`) ile çift yönlü senkronize çalışan, debounce edilmiş bellek içi indeksleme katmanı ve sıfır düzen kayması (CLS = 0) üreten sabit oranlı sonuç ızgarası inşa edildi.',
    metrics: [
      { num: '18ms', lbl: 'Çoklu Kesişim Sorgusu' },
      { num: 'Çift Yönlü', lbl: 'URL Query Senkronu' },
      { num: '0 Sıçrama', lbl: 'Sabit İskelet Oranı' }
    ],
    tags: ['URLSearchParams API', 'Parametrik Filtreleme', 'Performans Mühendisliği', 'Tablosal Veri'],
    archHighlights: [
      'Filtrelenmiş görünümün tek bir bağlantı kopyalanarak ekip arkadaşlarıyla birebir aynı durumda paylaşılabilmesi.',
      'Fiyat ve metrekare gibi tüm sayısal sütunlarda `tabular-nums` kullanılarak göz yormayan dikey karşılaştırma.',
      'Boş sonuç durumlarında kullanıcıya hangi daraltıcı kriteri gevşetmesi gerektiğini söyleyen akıllı geri bildirim.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Akıllı İlan Filtresi parametrik sorgu ve URL senkronizasyon diyagramı">
        <rect width="560" height="320" fill="#141412"/>
        <rect x="28" y="28" width="504" height="34" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="44" y="49" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">?konum=merkez&amp;fiyat_max=4500&amp;sirala=puan_azalan</text>

        <rect x="28" y="78" width="164" height="214" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="44" y="102" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">PARAMETRE MATRİSİ</text>
        <line x1="44" y1="126" x2="176" y2="126" stroke="#3A3833" stroke-width="4"/>
        <line x1="68" y1="126" x2="144" y2="126" stroke="#B9D938" stroke-width="4"/>
        <circle cx="68" cy="126" r="6" fill="#F5F2EB"/>
        <circle cx="144" cy="126" r="6" fill="#B9D938"/>
        <text x="44" y="150" fill="#C9C4B9" font-family="JetBrains Mono, monospace" font-size="9">Aralık: 1.200 — 4.500</text>
        <rect x="44" y="170" width="132" height="24" rx="2" fill="#121210" stroke="#B9D938"/>
        <text x="54" y="186" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="9">[✓] Doğrulanmış Kayıt</text>
        <rect x="44" y="204" width="132" height="24" rx="2" fill="#121210" stroke="#2F2D29"/>
        <text x="54" y="220" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="9">[✓] Anlık Müsaitlik</text>
        <text x="44" y="268" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="10">Sorgu: 18.4ms</text>

        <rect x="210" y="78" width="322" height="64" rx="3" fill="#1B1A18" stroke="#B9D938"/>
        <text x="228" y="104" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Kesişen Sonuç #01 · Eşleşme %98</text>
        <text x="228" y="124" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="10">SKOR: 9.8 · TABULAR-NUMS AKTİF</text>

        <rect x="210" y="153" width="322" height="64" rx="3" fill="#1B1A18" stroke="#34322E"/>
        <text x="228" y="179" fill="#C9C4B9" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Kesişen Sonuç #02 · Eşleşme %94</text>
        <text x="228" y="199" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">SKOR: 9.4 · CLS: 0.00</text>

        <rect x="210" y="228" width="322" height="64" rx="3" fill="#1B1A18" stroke="#34322E"/>
        <text x="228" y="254" fill="#C9C4B9" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Kesişen Sonuç #03 · Eşleşme %91</text>
        <text x="228" y="274" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">SKOR: 9.1 · URL SENKRON</text>
      </svg>
    `
  },
  {
    id: 'premium-tetris',
    code: 'VAKA-06',
    title: 'Premium Tetris',
    subtitle: '60 FPS Deterministik Kare Döngüsü ve Hassas Giriş Gecikmesi Mühendisliği',
    category: 'etkilesim-deneyim',
    categoryLabel: 'Etkileşim & Arayüz Mühendisliği',
    year: '2025',
    layout: 'case-card--featured',
    serviceParam: 'saas-urun',
    summary:
      'Tarayıcı tabanlı render performansı, `requestAnimationFrame` zamanlama hassasiyeti ve ses/hareket geri bildirim ergonomisini kanıtlamak üzere tasarlanan rafine etkileşim deneyimi.',
    problem:
      'Web tabanlı interaktif tuval uygulamalarında `setInterval` kaynaklı kare atlamaları, dokunmatik ekranlarda istemsiz kaydırmalar ve yüksek gecikmeli klavye tepkileri akıcılık hissini yok ediyordu.',
    solution:
      'Delta-zaman (`dt`) telafili deterministik oyun döngüsü, sıfır çöp toplama (GC) duraksaması üreten sabit matris tamponu ve `prefers-reduced-motion` tercihine saygı duyan dokunsal arayüz katmanı geliştirildi.',
    metrics: [
      { num: '60 FPS', lbl: 'Sabit Kare Hızı' },
      { num: '<4ms', lbl: 'Giriş Yanıt Gecikmesi' },
      { num: '0 GC', lbl: 'Bellek Dalgalanması' }
    ],
    tags: ['Canvas 2D & rAF', 'Deterministik Döngü', 'Mikro-Etkileşim', 'Giriş Ergonomisi'],
    archHighlights: [
      'Ekran yenileme hızından (60Hz / 120Hz) bağımsız tutarlı fizik ve düşüş hızı sağlayan delta-time mimarisi.',
      'Hayalet parça (ghost piece) izdüşümü, sonraki parça kuyruğu ve tablosal canlı telemetri göstergeleri.',
      'Masaüstü klavye tekrar gecikmesi (DAS/ARR) ve mobil dokunmatik jestler için özel kalibre edilmiş kontrol katmanı.'
    ],
    svg: `
      <svg viewBox="0 0 560 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Premium Tetris 60 FPS deterministik oyun döngüsü ve matris mimarisi">
        <rect width="560" height="320" fill="#141412"/>
        <g stroke="#22211E" stroke-width="1">
          <path d="M0 32H560M0 64H560M0 96H560M0 128H560M0 160H560M0 192H560M0 224H560M0 256H560M0 288H560"/>
        </g>
        <rect x="48" y="24" width="176" height="272" rx="2" fill="#11110F" stroke="#3A3833"/>
        <g stroke="#1E1D1A" stroke-width="1">
          <path d="M80 24V296M112 24V296M144 24V296M176 24V296M208 24V296"/>
          <path d="M48 64H224M48 104H224M48 144H224M48 184H224M48 224H224M48 264H224"/>
        </g>
        <!-- Aktif Tetromino -->
        <rect x="113" y="65" width="30" height="38" fill="#B9D938"/>
        <rect x="81" y="105" width="30" height="38" fill="#B9D938"/>
        <rect x="113" y="105" width="30" height="38" fill="#B9D938"/>
        <rect x="145" y="105" width="30" height="38" fill="#B9D938"/>
        <!-- Ghost İzdüşüm -->
        <rect x="113" y="185" width="30" height="38" fill="none" stroke="#B9D938" stroke-dasharray="3 3"/>
        <rect x="81" y="225" width="30" height="38" fill="none" stroke="#B9D938" stroke-dasharray="3 3"/>
        <rect x="113" y="225" width="30" height="38" fill="none" stroke="#B9D938" stroke-dasharray="3 3"/>
        <rect x="145" y="225" width="30" height="38" fill="none" stroke="#B9D938" stroke-dasharray="3 3"/>
        <!-- Alt Kilitli Katman -->
        <rect x="49" y="265" width="30" height="30" fill="#383531"/>
        <rect x="81" y="265" width="30" height="30" fill="#524E48"/>
        <rect x="145" y="265" width="30" height="30" fill="#383531"/>
        <rect x="177" y="265" width="46" height="30" fill="#524E48"/>

        <rect x="260" y="36" width="252" height="116" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="278" y="62" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">RENDER DÖNGÜ TELEMETRİSİ</text>
        <text x="278" y="96" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700">16.67 ms / kare</text>
        <text x="278" y="120" fill="#B9D938" font-family="JetBrains Mono, monospace" font-size="11">rAF Delta-Time · DAS 130ms / ARR 28ms</text>
        <text x="278" y="138" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="10">● Sabit TypedArray Matris Belleği</text>

        <rect x="260" y="172" width="252" height="112" rx="3" fill="#1B1A18" stroke="#3A3833"/>
        <text x="278" y="198" fill="#9B9589" font-family="JetBrains Mono, monospace" font-size="10">SKOR &amp; SEVİYE TABLOSU (TABULAR-NUMS)</text>
        <text x="278" y="232" fill="#F5F2EB" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700">048,920 PT · LVL 12</text>
        <rect x="278" y="252" width="216" height="8" fill="#262522"/>
        <rect x="278" y="252" width="174" height="8" fill="#B9D938"/>
      </svg>
    `
  }
];
