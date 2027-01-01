/**
 * YSNDESİGN — Hizmetler Sayfası: Mimari Katman İnceleyici & İnteraktif Kapsam/Sprint Simülatörü
 */

const LAYER_SPECS = {
  foundation: {
    kicker: 'KATMAN 01 · BİLGİ & AKIŞ MİMARİSİ',
    title: 'Karar Akışı, Taksonomi ve Semantik İskelet',
    desc: 'Piksel çizimine geçmeden önce kullanıcının 3 saniye içinde neyi anlayacağını, hangi kanıtla ikna olacağını ve hangi eyleme yöneleceğini yapısal olarak kilitleriz.',
    sla: 'Çıktı Formatı: Akış Diyagramı + Semantik HTML5 Landmark Şeması',
    outputs: [
      'Kullanıcı karar ağacı ve dönüşüm sürtünme analizi',
      '12 sütun asimetrik içerik hiyerarşisi ve ekran okuyucu landmark planı',
      'URL rota yapısı ve yapısal veri (JSON-LD Schema) haritası'
    ]
  },
  tokens: {
    kicker: 'KATMAN 02 · TASARIM TOKEN SİSTEMİ',
    title: '3 Katmanlı Token Mimarisi (Primitive -> Semantic -> Component)',
    desc: 'Rastgele hex kodları ve tutarsız boşluklar yerine, doğrudan CSS Custom Properties ile eşleşen ölçeklenebilir bir görsel dil kurarız.',
    sla: 'Çıktı Formatı: `tokens.css` + Açık/Koyu Tema Kontrast Matrisi',
    outputs: [
      'APCA / WCAG AA+ doğrulanmış açık kağıt ve koyu obsidyen renk paletleri',
      'Akışkan `clamp()` tipografi ölçeği ve `tabular-nums` veri hizalaması',
      'Kasıtlı köşe yarıçapları ve fiziksel hareket eğrisi (`cubic-bezier`) tanımları'
    ]
  },
  components: {
    kicker: 'KATMAN 03 · ÜRETİM BİLEŞEN MÜHENDİSLİĞİ',
    title: 'Erişilebilir, Durum Kontrollü Ön Yüz Bileşenleri',
    desc: 'Yalnızca mutlu senaryoyu (happy-path) değil; yükleme, boş veri, doğrulama hatası ve klavye odağı durumlarını sıfır düzen kaymasıyla (CLS = 0) kodlarız.',
    sla: 'Çıktı Formatı: Modüler ES Bileşenleri / React veya Saf Web Standartları',
    outputs: [
      'Native `<dialog>`, akordeon, filtre ve doğrulamalı form primitifleri',
      'Stok görsel yerine ölçeklenebilir, temaya duyarlı teknik SVG diyagramları',
      '`prefers-reduced-motion` ve tam klavye navigasyonu uyumluluğu'
    ]
  },
  telemetry: {
    kicker: 'KATMAN 04 · PERFORMANS & YAYIN KALİTESİ',
    title: 'Core Web Vitals, Paket Bütçesi ve Canlı Doğrulama',
    desc: 'Tasarımın gerçek cihazlarda ve zayıf bağlantılarda da stüdyo kalitesinde çalışmasını garanti altına alan mühendislik kalite kapısı.',
    sla: 'Hedef Bütçe: LCP < 1.2sn · CLS 0.00 · INP < 80ms',
    outputs: [
      'Kritik render yolu optimizasyonu ve sıfır gereksiz bağımlılık denetimi',
      'View Transitions API ile kesintisiz çok sayfalı geçiş kurgusu',
      'Üretim derlemesi (`vite build`), SEO meta doğrulaması ve temiz devir paketi'
    ]
  }
};

const SIMULATOR_TRACKS = {
  'mimari-web': {
    label: 'Editoryal Web & Dönüşüm Platformu',
    baseSprints: 3,
    baseWeeks: 6,
    team: 'Baş Tasarım Mühendisi + Ön Yüz Mimarı',
    phases: [
      { code: 'S1', name: 'Mimari & Akış' },
      { code: 'S2', name: 'Token & Görsel Dil' },
      { code: 'S3', name: 'Üretim Kod & CWV' },
      { code: 'QA', name: 'Yayın & Devir' }
    ],
    deliverables: [
      'Bespoke çok sayfalı duyarlı web mimarisi (stok şablonsuz)',
      '3 katmanlı CSS token sistemi ve açık/koyu tema desteği',
      'Doğrulamalı teklif/iletişim akışları ve Lighthouse 95+ performans garantisi'
    ]
  },
  'tasarim-sistemi': {
    label: 'Tasarım Sistemi & Token Mimarisi',
    baseSprints: 4,
    baseWeeks: 8,
    team: 'Tasarım Sistemleri Mimarı + UI Mühendisi',
    phases: [
      { code: 'S1', name: 'UI Envanter Denetimi' },
      { code: 'S2', name: 'Token & Tipografi' },
      { code: 'S3', name: 'Çekirdek Primitifler' },
      { code: 'S4', name: 'Entegrasyon & Rehber' }
    ],
    deliverables: [
      'Primitive, Semantic ve Component katmanlı CSS/JSON token paketi',
      '24+ erişilebilir çekirdek arayüz bileşeni (Form, Dialog, Tablo, Navigasyon)',
      'Mühendislik ekibi için kod standartları ve entegrasyon kılavuzu'
    ]
  },
  'saas-urun': {
    label: 'SaaS Ürün Arayüzü & Ön Yüz Mühendisliği',
    baseSprints: 5,
    baseWeeks: 10,
    team: 'Ürün Mimarı + Kıdemli Ön Yüz Mühendisi',
    phases: [
      { code: 'S1', name: 'Durum & Veri Modeli' },
      { code: 'S2', name: 'Çalışma Alanı UI' },
      { code: 'S3', name: 'İnteraktif Modüller' },
      { code: 'S4-5', name: 'Uç Durum & Optimizasyon' }
    ],
    deliverables: [
      'Yüksek veri yoğunluklu panel, filtreleme ve iş akışı ekranları',
      'Boş durum, hata toleransı, klavye kısayolları ve iyimser UI güncellemeleri',
      '60 FPS etkileşim bütçesi ve temiz modüler ön yüz kod tabanı'
    ]
  },
  'performans-denetim': {
    label: 'Mimari Refactor & Core Web Vitals Denetimi',
    baseSprints: 2,
    baseWeeks: 4,
    team: 'Kıdemli Ön Yüz Performans Mimarı',
    phases: [
      { code: 'S1', name: 'Darboğaz & CLS Analizi' },
      { code: 'S2', name: 'CSS/JS Refactor' },
      { code: 'QA', name: 'Erişilebilirlik Testi' },
      { code: 'CANLI', name: 'Metrik Doğrulama' }
    ],
    deliverables: [
      'Mevcut ürün üzerinde kapsamlı LCP, INP, CLS ve paket şişkinliği raporu',
      'Görsel kaymaları (CLS) ve render engelleyici betikleri temizleyen kod yamaları',
      'WCAG AA+ kontrast, klavye odak halkası ve semantik HTML iyileştirmesi'
    ]
  }
};

const SIMULATOR_ADDONS = {
  wcag: {
    label: 'WCAG AA+ & Klavye Erişilebilirlik Sertifikasyonu',
    sprints: 0.5,
    weeks: 1,
    deliverable: 'Ekran okuyucu (VoiceOver/NVDA) ve tam klavye erişilebilirlik denetim raporu'
  },
  'svg-motion': {
    label: 'Özgün Teknik SVG & Mikro-Etkileşim Katmanı',
    sprints: 0.5,
    weeks: 1,
    deliverable: 'Ürüne özel interaktif mimari SVG diyagramları ve `prefers-reduced-motion` uyumlu geçişler'
  },
  docs: {
    label: 'Yaşayan Bileşen & Devir Dokümantasyonu',
    sprints: 0.5,
    weeks: 1,
    deliverable: 'Geliştirici ekibiniz için bileşen kullanım örnekleri ve mimari karar kayıtları (ADR)'
  },
  'seo-schema': {
    label: 'Teknik SEO, Schema.org & Performans Telemetrisi',
    sprints: 0.5,
    weeks: 1,
    deliverable: 'JSON-LD yapısal veri şemaları, OpenGraph varlıkları ve gerçek kullanıcı metrik kancaları'
  }
};

export function initServicesPage() {
  initLayerInspector();
  initScopeSimulator();
}

function initLayerInspector() {
  const inspector = document.querySelector('[data-layer-inspector]');
  if (!inspector) return;

  const plates = inspector.querySelectorAll('.svg-stack-plate[data-layer]');
  const triggers = inspector.querySelectorAll('[data-layer-trigger]');
  const kickerEl = inspector.querySelector('[data-layer-kicker]');
  const titleEl = inspector.querySelector('[data-layer-title]');
  const descEl = inspector.querySelector('[data-layer-desc]');
  const slaEl = inspector.querySelector('[data-layer-sla]');
  const listEl = inspector.querySelector('[data-layer-outputs]');

  const activate = (layerKey) => {
    const spec = LAYER_SPECS[layerKey];
    if (!spec) return;

    plates.forEach((plate) => {
      plate.dataset.active = String(plate.dataset.layer === layerKey);
    });

    triggers.forEach((btn) => {
      const isMatch = btn.dataset.layerTrigger === layerKey;
      btn.setAttribute('aria-pressed', String(isMatch));
      btn.classList.toggle('btn--primary', isMatch);
      btn.classList.toggle('btn--outline', !isMatch);
    });

    if (kickerEl) kickerEl.textContent = spec.kicker;
    if (titleEl) titleEl.textContent = spec.title;
    if (descEl) descEl.textContent = spec.desc;
    if (slaEl) slaEl.textContent = spec.sla;
    if (listEl) {
      listEl.innerHTML = spec.outputs.map((item) => `<li>${item}</li>`).join('');
    }
  };

  plates.forEach((plate) => {
    plate.addEventListener('click', () => activate(plate.dataset.layer));
    plate.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(plate.dataset.layer);
      }
    });
  });

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.dataset.layerTrigger));
  });

  activate('tokens');
}

function initScopeSimulator() {
  const shell = document.querySelector('[data-scope-simulator]');
  if (!shell) return;

  const trackButtons = shell.querySelectorAll('.sim-radio-card[data-sim-track]');
  const addonButtons = shell.querySelectorAll('.sim-check-card[data-sim-addon]');

  const trackTitleEl = shell.querySelector('[data-sim-selected-title]');
  const sprintsEl = shell.querySelector('[data-sim-sprints]');
  const weeksEl = shell.querySelector('[data-sim-weeks]');
  const teamEl = shell.querySelector('[data-sim-team]');
  const phasesEl = shell.querySelector('[data-sim-phases]');
  const deliverablesEl = shell.querySelector('[data-sim-deliverables]');
  const ctaEl = shell.querySelector('[data-sim-cta]');

  let selectedTrack = 'mimari-web';
  const selectedAddons = new Set(['wcag']);

  const render = () => {
    const track = SIMULATOR_TRACKS[selectedTrack] || SIMULATOR_TRACKS['mimari-web'];

    let totalSprints = track.baseSprints;
    let totalWeeks = track.baseWeeks;
    const deliverables = [...track.deliverables];
    const addonLabels = [];

    selectedAddons.forEach((addonKey) => {
      const addon = SIMULATOR_ADDONS[addonKey];
      if (addon) {
        totalSprints += addon.sprints;
        totalWeeks += addon.weeks;
        deliverables.push(addon.deliverable);
        addonLabels.push(addon.label);
      }
    });

    trackButtons.forEach((btn) => {
      const active = btn.dataset.simTrack === selectedTrack;
      btn.setAttribute('aria-checked', String(active));
    });

    addonButtons.forEach((btn) => {
      const active = selectedAddons.has(btn.dataset.simAddon);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (trackTitleEl) trackTitleEl.textContent = track.label;
    if (sprintsEl) {
      sprintsEl.textContent = Number.isInteger(totalSprints)
        ? `${totalSprints} Sprint`
        : `${totalSprints.toFixed(1)} Sprint`;
    }
    if (weeksEl) weeksEl.textContent = `~${totalWeeks} Hafta`;
    if (teamEl) teamEl.textContent = track.team;

    if (phasesEl) {
      phasesEl.innerHTML = track.phases
        .map(
          (p) => `
          <div class="sprint-bar-seg">
            <span class="t-mono" style="display: block; color: var(--accent-text); font-weight: 700;">${p.code}</span>
            <span style="display: block; font-size: 0.76rem; margin-top: 0.15rem; font-weight: 600;">${p.name}</span>
          </div>
        `
        )
        .join('');
    }

    if (deliverablesEl) {
      deliverablesEl.innerHTML = deliverables.map((d) => `<li>${d}</li>`).join('');
    }

    if (ctaEl) {
      const qs = new URLSearchParams();
      qs.set('hizmet', selectedTrack);
      qs.set('sure', `${totalWeeks} Hafta (${totalSprints} Sprint)`);
      if (addonLabels.length) {
        qs.set('ek', Array.from(selectedAddons).join(','));
      }
      ctaEl.href = `iletisim.html?${qs.toString()}#teklif-formu`;
    }
  };

  trackButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTrack = btn.dataset.simTrack || 'mimari-web';
      render();
    });
  });

  addonButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.simAddon;
      if (!key) return;
      if (selectedAddons.has(key)) {
        selectedAddons.delete(key);
      } else {
        selectedAddons.add(key);
      }
      render();
    });
  });

  render();
}
