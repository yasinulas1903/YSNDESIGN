/**
 * YSNDESİGN — Doğrulamalı Brif / İletişim / Kariyer Formları ve Rol Akordeonu
 * Özellikler: URL parametre aktarımı (?hizmet, ?proje, ?ek, ?sure, ?rol),
 * localStorage taslak kaydı, CLS=0 hata yuvaları, panoya kopyalama, mailto ve VITE_BRIEF_ENDPOINT.
 */

import {
  showToast,
  copyTextToClipboard,
  safeStorageGet,
  safeStorageSet,
  safeStorageRemove
} from './core-ui.js';

const ADDON_NAMES = {
  wcag: 'WCAG AA+ Erişilebilirlik Sertifikasyonu',
  'svg-motion': 'Özgün Teknik SVG & Mikro-Etkileşim Katmanı',
  docs: 'Yaşayan Bileşen & Devir Dokümantasyonu',
  'seo-schema': 'Teknik SEO, Schema.org & CWV Telemetrisi'
};

const SERVICE_LABELS = {
  'mimari-web': 'Editoryal Web & Dönüşüm Platformu',
  'tasarim-sistemi': 'Tasarım Sistemi & Token Mimarisi',
  'saas-urun': 'SaaS Ürün Arayüzü & Ön Yüz Mühendisliği',
  'performans-denetim': 'Mimari Refactor & Core Web Vitals Denetimi',
  genel: 'Genel Tanışma & Teknik Danışmanlık'
};

export function initFormsAndAccordions() {
  initRoleAccordions();
  document.querySelectorAll('form[data-studio-form]').forEach((form) => {
    setupStudioForm(form);
  });
}

function initRoleAccordions() {
  const triggers = document.querySelectorAll('.role-trigger[aria-controls]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      const icon = btn.querySelector('[data-role-chevron]');
      if (icon) {
        icon.textContent = !expanded ? '−' : '+';
      }
    });
  });

  document.querySelectorAll('[data-apply-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const roleVal = btn.dataset.applyRole;
      const roleSelect = document.querySelector('form[data-studio-form="career"] select[name="pozisyon"]');
      const formSection = document.getElementById('basvuru-formu');
      if (roleSelect && roleVal) {
        roleSelect.value = roleVal;
        roleSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => {
          const firstInput = formSection.querySelector('input[name="ad_soyad"]');
          if (firstInput) firstInput.focus();
        }, 350);
      }
    });
  });
}

function setupStudioForm(form) {
  const formType = form.dataset.studioForm || 'brief';
  const draftKey = `ysndesign-draft-${formType}`;
  const draftStatusEl = form.querySelector('[data-draft-status]');
  const draftClearBtn = form.querySelector('[data-draft-clear]');
  const summaryBox = form.parentElement?.querySelector('[data-brief-summary-box]') || document.querySelector(`[data-brief-summary-box="${formType}"]`);
  const summaryPre = summaryBox?.querySelector('[data-brief-summary-pre]');
  const copySummaryBtn = summaryBox?.querySelector('[data-summary-copy]');
  const mailtoLink = summaryBox?.querySelector('[data-summary-mailto]');

  // 1. Varsa kaydedilmiş yerel taslağı yükle
  restoreDraft(form, draftKey, draftStatusEl);

  // 2. URL parametrelerinden gelen kapsam simülasyonu veya vaka seçimini uygula
  hydrateFromQueryParams(form, formType);

  // 3. Canlı doğrulama temizliği ve otomatik taslak kaydı
  let draftTimer = null;
  const onFieldChange = (e) => {
    const target = e.target;
    if (target && target.matches('.field-input, .field-select, .field-textarea, input[type="checkbox"]')) {
      if (target.getAttribute('aria-invalid') === 'true') {
        validateSingleField(target);
      }
      window.clearTimeout(draftTimer);
      draftTimer = window.setTimeout(() => {
        saveDraft(form, draftKey, draftStatusEl);
      }, 280);
    }
  };

  form.addEventListener('input', onFieldChange);
  form.addEventListener('change', onFieldChange);

  // Taslak sıfırlama
  if (draftClearBtn) {
    draftClearBtn.addEventListener('click', () => {
      form.reset();
      clearAllErrors(form);
      safeStorageRemove(draftKey);
      if (draftStatusEl) {
        draftStatusEl.textContent = 'Taslak temizlendi · Yeni giriş bekleniyor';
      }
      if (summaryBox) {
        summaryBox.hidden = true;
      }
      showToast('Kaydedilmiş form taslağı temizlendi.');
    });
  }

  let latestSummaryText = '';

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      if (!latestSummaryText) return;
      const ok = await copyTextToClipboard(latestSummaryText);
      if (ok) {
        showToast('Yapılandırılmış özet panoya kopyalandı.');
      } else {
        showToast('Panoya kopyalama başarısız oldu.', 'error');
      }
    });
  }

  // 4. Form Gönderimi
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const { valid, firstInvalid } = validateForm(form);
    if (!valid) {
      if (firstInvalid && typeof firstInvalid.focus === 'function') {
        firstInvalid.focus();
      }
      showToast('Lütfen işaretli zorunlu alanları kontrol edin.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnLabel = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'İşleniyor...';
    }

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const refCode = `YSN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    latestSummaryText = buildStructuredSummary(formType, payload, refCode);

    const endpoint = (import.meta.env?.VITE_BRIEF_ENDPOINT || '').trim();
    const studioEmail = (import.meta.env?.VITE_STUDIO_EMAIL || 'info@ysndesign.com').trim();
    let remoteDelivered = false;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ refCode, formType, submittedAt: new Date().toISOString(), ...payload })
        });
        remoteDelivered = res.ok;
      } catch {
        remoteDelivered = false;
      }
    }

    if (summaryBox && summaryPre) {
      summaryPre.textContent = latestSummaryText;
      summaryBox.hidden = false;

      if (mailtoLink) {
        const subject =
          formType === 'career'
            ? `[YSNDESİGN İş Birliği · ${refCode}] ${payload.ad_soyad || ''}`
            : `[YSNDESİGN Proje Brifi · ${refCode}] ${SERVICE_LABELS[payload.hizmet] || payload.hizmet || 'Yeni Talep'}`;
        mailtoLink.href = `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(latestSummaryText)}`;
      }

      summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    safeStorageRemove(draftKey);
    if (draftStatusEl) {
      draftStatusEl.textContent = remoteDelivered
        ? `İletildi (${refCode}) · Yerel taslak temizlendi`
        : `Brif paketi hazır (${refCode}) · Yerel taslak temizlendi`;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnLabel;
    }

    showToast(
      remoteDelivered
        ? `Talebiniz (${refCode}) stüdyo sistemine başarıyla iletildi.`
        : `Brif özetiniz (${refCode}) oluşturuldu. Tek tıkla kopyalayabilir veya e-posta ile gönderebilirsiniz.`
    );
  });
}

function hydrateFromQueryParams(form, formType) {
  const params = new URLSearchParams(window.location.search);
  if (![...params.keys()].length) return;

  if (formType === 'brief') {
    const rawService = params.get('hizmet');
    const projectRef = params.get('proje');
    const addonsRaw = params.get('ek');
    const durationRaw = params.get('sure');

    const serviceMap = {
      web: 'mimari-web',
      'mimari-web': 'mimari-web',
      sistem: 'tasarim-sistemi',
      'tasarim-sistemi': 'tasarim-sistemi',
      saas: 'saas-urun',
      'saas-urun': 'saas-urun',
      performans: 'performans-denetim',
      'performans-denetim': 'performans-denetim'
    };

    const serviceSelect = form.querySelector('[name="hizmet"]');
    if (rawService && serviceSelect && serviceMap[rawService]) {
      serviceSelect.value = serviceMap[rawService];
    }

    const timelineInput = form.querySelector('[name="sure_butce"]');
    if (durationRaw && timelineInput && !timelineInput.value) {
      timelineInput.value = `Simülatör Tahmini: ${durationRaw}`;
    }

    const detailArea = form.querySelector('[name="detay"]');
    if (detailArea) {
      const notes = [];
      if (projectRef) {
        notes.push(`Referans Vaka Mimarisi: ${projectRef}`);
      }
      if (addonsRaw) {
        const mapped = addonsRaw
          .split(',')
          .map((k) => ADDON_NAMES[k.trim()] || k.trim())
          .filter(Boolean);
        if (mapped.length) {
          notes.push(`Seçilen Ek Mühendislik Modülleri: ${mapped.join(', ')}`);
        }
      }
      if (notes.length && !detailArea.value.includes(notes[0])) {
        const prefix = notes.join('\n') + '\n\nProje Hedefi: ';
        detailArea.value = detailArea.value ? `${notes.join('\n')}\n\n${detailArea.value}` : prefix;
      }
    }

    const prefillBanner = document.querySelector('[data-prefill-notice]');
    if (prefillBanner && (rawService || projectRef || durationRaw)) {
      prefillBanner.hidden = false;
      const label = SERVICE_LABELS[serviceMap[rawService]] || projectRef || 'Seçili kapsam';
      prefillBanner.textContent = `AKTARILAN KAPSAM AKTİF: ${label}${durationRaw ? ` · ${durationRaw}` : ''}`;
    }
  }

  if (formType === 'career') {
    const roleParam = params.get('rol');
    const roleSelect = form.querySelector('[name="pozisyon"]');
    if (roleParam && roleSelect) {
      roleSelect.value = roleParam;
    }
  }
}

function validateForm(form) {
  let valid = true;
  let firstInvalid = null;

  const fields = form.querySelectorAll('[data-validate]');
  fields.forEach((field) => {
    const ok = validateSingleField(field);
    if (!ok) {
      valid = false;
      if (!firstInvalid) firstInvalid = field;
    }
  });

  return { valid, firstInvalid };
}

function validateSingleField(field) {
  const rule = field.dataset.validate || '';
  const group = field.closest('.field-group') || field.parentElement;
  const errEl = group ? group.querySelector('.field-error') : null;
  let errorMsg = '';

  const val = field.type === 'checkbox' ? (field.checked ? 'checked' : '') : field.value.trim();

  if (rule.includes('required') && !val) {
    errorMsg = field.dataset.errorRequired || 'Bu alan zorunludur.';
  } else if (val && rule.includes('email')) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRe.test(val)) {
      errorMsg = 'Geçerli bir kurumsal veya kişisel e-posta adresi girin.';
    }
  } else if (val && rule.includes('url')) {
    try {
      const normalized = /^https?:\/\//i.test(val) ? val : `https://${val}`;
      const u = new URL(normalized);
      if (!u.hostname.includes('.')) throw new Error('invalid');
    } catch {
      errorMsg = 'Geçerli bir GitHub, portfolyo veya LinkedIn bağlantısı girin.';
    }
  } else if (val && rule.includes('min20') && val.length < 20) {
    errorMsg = `Mimari değerlendirme için en az 20 karakter yazın (${val.length}/20).`;
  }

  const isInvalid = Boolean(errorMsg);
  field.setAttribute('aria-invalid', String(isInvalid));
  if (errEl) {
    errEl.textContent = errorMsg;
  }

  return !isInvalid;
}

function clearAllErrors(form) {
  form.querySelectorAll('[aria-invalid]').forEach((el) => {
    el.removeAttribute('aria-invalid');
  });
  form.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
}

function saveDraft(form, key, statusEl) {
  const data = {};
  let hasContent = false;

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    if (!el.name || el.type === 'checkbox' || el.type === 'submit') return;
    data[el.name] = el.value;
    if (el.value.trim()) hasContent = true;
  });

  if (!hasContent) {
    safeStorageRemove(key);
    return;
  }

  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  safeStorageSet(key, JSON.stringify({ savedAt: timeStr, fields: data }));

  if (statusEl) {
    statusEl.textContent = `Taslak yerel bellekte korundu · ${timeStr}`;
  }
}

function restoreDraft(form, key, statusEl) {
  const raw = safeStorageGet(key);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.fields !== 'object') return;
    let restoredAny = false;

    Object.entries(parsed.fields).forEach(([name, value]) => {
      const field = form.elements.namedItem(name);
      if (field && typeof value === 'string' && value.trim()) {
        field.value = value;
        restoredAny = true;
      }
    });

    if (restoredAny && statusEl) {
      statusEl.textContent = `Önceki taslak geri yüklendi (${parsed.savedAt || 'yerel kayıt'})`;
    }
  } catch {
    safeStorageRemove(key);
  }
}

function buildStructuredSummary(formType, payload, refCode) {
  const dateStr = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date());

  if (formType === 'career') {
    return [
      `YSNDESİGN — İŞ BİRLİĞİ & YETENEK AĞI BAŞVURUSU [${refCode}]`,
      `Tarih: ${dateStr}`,
      `------------------------------------------------------------`,
      `Ad Soyad      : ${payload.ad_soyad || '-'}`,
      `E-posta       : ${payload.eposta || '-'}`,
      `Rol / Disiplin: ${payload.pozisyon || '-'}`,
      `Portfolyo/Git : ${payload.portfolyo || '-'}`,
      `Çalışma Modeli: ${payload.model || 'Uzaktan / Proje Bazlı'}`,
      `------------------------------------------------------------`,
      `Teknik Yaklaşım & Katkı Notu:`,
      `${payload.ozet || '-'}`
    ].join('\n');
  }

  return [
    `YSNDESİGN — TEKNİK PROJE BRİFİ [${refCode}]`,
    `Tarih: ${dateStr}`,
    `------------------------------------------------------------`,
    `Ad Soyad / Kurum : ${payload.ad_soyad || '-'}`,
    `E-posta          : ${payload.eposta || '-'}`,
    `Mimari Disiplin  : ${SERVICE_LABELS[payload.hizmet] || payload.hizmet || '-'}`,
    `Hedef Süre/Bütçe : ${payload.sure_butce || 'Belirtilmedi (Keşif görüşmesinde netleşecek)'}`,
    `Mevcut Bağlantı  : ${payload.mevcut_url || 'Yeni ürün (Sıfırdan kurulum)'}`,
    `------------------------------------------------------------`,
    `Kapsam, Problem Tanımı & Teknik Beklentiler:`,
    `${payload.detay || '-'}`
  ].join('\n');
}
