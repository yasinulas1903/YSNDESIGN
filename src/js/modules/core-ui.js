/**
 * YSNDESİGN — Çekirdek Arayüz Modülü
 * Tema yönetimi, mobil çekmece, İstanbul canlı stüdyo saati, toast bildirimleri,
 * scroll-reveal, Hero X-Ray denetçisi ve Scroll-Scrubbed mühendislik sahnesi.
 */

const THEME_KEY = 'ysndesign-theme';

export function showToast(message, tone = 'ok') {
  let region = document.querySelector('.toast-region');
  if (!region) {
    region = document.createElement('div');
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'false');
    document.body.appendChild(region);
  }

  const toast = document.createElement('div');
  toast.className = 'studio-toast';
  toast.dataset.tone = tone;
  toast.setAttribute('role', tone === 'error' ? 'alert' : 'status');

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'studio-toast__close';
  closeBtn.setAttribute('aria-label', 'Bildirimi kapat');
  closeBtn.textContent = '×';

  toast.append(textSpan, closeBtn);
  region.appendChild(toast);

  // Bir sonraki boyama karesinde CSS transition başlat
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });
  });

  let removed = false;
  const dismiss = () => {
    if (removed) return;
    removed = true;
    toast.classList.remove('is-visible');
    window.setTimeout(() => {
      toast.remove();
    }, 260);
  };

  closeBtn.addEventListener('click', dismiss);
  window.setTimeout(dismiss, 4200);
}

export function initTheme() {
  const root = document.documentElement;
  const saved = safeStorageGet(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initialTheme, false);

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  function applyTheme(theme, persist) {
    if (theme === 'dark') {
      root.dataset.theme = 'dark';
    } else {
      delete root.dataset.theme;
    }
    if (persist) {
      safeStorageSet(THEME_KEY, theme);
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Açık kağıt temasına geç' : 'Koyu teknik baskı temasına geç'
      );
      btn.setAttribute(
        'title',
        isDark ? 'Açık temaya geç' : 'Koyu temaya geç'
      );
    });
  }
}

export function initMobileNav() {
  const trigger = document.querySelector('.mobile-menu-trigger');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-nav-backdrop');
  if (!trigger || !drawer || !backdrop) return;

  const closeButtons = drawer.querySelectorAll('[data-mobile-close]');
  let lastFocused = null;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('drawer-lock', open);
    trigger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));

    if (open) {
      lastFocused = document.activeElement;
      const firstFocusable = drawer.querySelector('button, a');
      if (firstFocusable) {
        window.setTimeout(() => firstFocusable.focus(), 40);
      }
    } else if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  trigger.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setOpen(!isOpen);
  });

  backdrop.addEventListener('click', () => setOpen(false));
  closeButtons.forEach((btn) => btn.addEventListener('click', () => setOpen(false)));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

export function initStudioStatus() {
  const pills = document.querySelectorAll('[data-studio-status]');
  if (!pills.length) return;

  const update = () => {
    const now = new Date();
    let hour = 10;
    let minute = '00';
    let weekday = 'Mon';

    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Istanbul',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      hour = Number(map.hour ?? 10);
      if (hour === 24) hour = 0;
      minute = map.minute ?? '00';
      weekday = map.weekday ?? 'Mon';
    } catch {
      hour = now.getHours();
      minute = String(now.getMinutes()).padStart(2, '0');
    }

    const isWeekday = !['Sat', 'Sun'].includes(weekday);
    const isOpen = isWeekday && hour >= 9 && hour < 18;
    const formattedClock = `${String(hour).padStart(2, '0')}:${minute}`;

    pills.forEach((pill) => {
      pill.dataset.open = String(isOpen);
      const labelNode = pill.querySelector('[data-studio-status-text]');
      const text = isOpen
        ? `IST ${formattedClock} · Stüdyo Açık`
        : `IST ${formattedClock} · Asenkron Brif Aktif`;
      if (labelNode) {
        labelNode.textContent = text;
      } else {
        pill.innerHTML = `<span class="status-pill__dot" aria-hidden="true"></span><span>${text}</span>`;
      }
    });
  };

  update();
  window.setInterval(update, 30000);
}

export function initDynamicYearAndCopy() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = year;
  });

  document.querySelectorAll('.copy-trigger[data-copy]').forEach((btn) => {
    const originalText = btn.textContent.trim() || 'Kopyala';
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || '';
      if (!value) return;
      const ok = await copyTextToClipboard(value);
      if (ok) {
        btn.dataset.copied = 'true';
        btn.textContent = 'Kopyalandı';
        showToast(`Panoya kopyalandı: ${value}`);
        window.setTimeout(() => {
          delete btn.dataset.copied;
          btn.textContent = originalText;
        }, 2000);
      } else {
        showToast('Kopyalama izni alınamadı, metni seçerek kopyalayabilirsiniz.', 'error');
      }
    });
  });
}

export async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback aşağıda
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

export function initHeroXray() {
  const stage = document.querySelector('.blueprint-stage[data-view]');
  const tabs = document.querySelectorAll('.xray-tab[data-xray-target]');
  const caption = document.querySelector('[data-xray-caption]');
  if (!stage || !tabs.length) return;

  const captions = {
    surface: 'KATMAN 03/03 · Üretim Arayüzü — Semantik HTML + Sıfır Düzen Kayması',
    tokens: 'KATMAN 02/03 · Tasarım Tokenları — Primitive -> Semantic -> Component Eşlemesi',
    wire: 'KATMAN 01/03 · Yapısal İskelet — 12 Sütun Asimetrik Editoryal Grid'
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.xrayTarget || 'surface';
      stage.dataset.view = target;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      if (caption && captions[target]) {
        caption.textContent = captions[target];
      }
    });
  });
}

export function initScrollArchitecture() {
  const track = document.querySelector('.scroll-arch__track');
  if (!track) return;

  const buttons = Array.from(track.querySelectorAll('.arch-step-btn[data-arch-step]'));
  const nodes = Array.from(track.querySelectorAll('.arch-svg-node[data-arch-node]'));
  const fill = track.querySelector('.arch-progress-fill');
  const readout = track.querySelector('[data-arch-readout]');
  if (!buttons.length) return;

  const stepReadouts = [
    'FAZ 01 · PROBLEM & BİLGİ MİMARİSİ — Kullanıcı karar akışı ve içerik hiyerarşisi kilitlenir.',
    'FAZ 02 · TOKEN & BİLEŞEN SİSTEMİ — Renk, tipografi ve durum primitifleri kodla eşitlenir.',
    'FAZ 03 · ÖN YÜZ MÜHENDİSLİĞİ — Sıfır şişkinlikli, klavye erişilebilir üretim bileşenleri yazılır.',
    'FAZ 04 · TELEMETRİ & YAYIN DOĞRULAMASI — LCP < 1.2sn, CLS = 0.00 ve WCAG AA+ denetimi tamamlanır.'
  ];

  let activeIndex = 0;

  const setActiveStep = (idx, progressRatio = null) => {
    const clamped = Math.max(0, Math.min(buttons.length - 1, idx));
    activeIndex = clamped;

    buttons.forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    nodes.forEach((node) => {
      const nodeIdx = Number(node.dataset.archNode || 0);
      node.classList.toggle('is-lit', nodeIdx <= clamped);
    });

    const scale = progressRatio !== null ? progressRatio : (clamped + 1) / buttons.length;
    if (fill) {
      fill.style.transform = `scaleX(${Math.max(0.08, Math.min(1, scale)).toFixed(3)})`;
    }

    if (readout && stepReadouts[clamped]) {
      readout.textContent = stepReadouts[clamped];
    }
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopQuery = window.matchMedia('(min-width: 960px)');

  if (!reducedMotion) {
    track.dataset.scrubReady = 'true';
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (!reducedMotion && desktopQuery.matches && track.dataset.scrubReady === 'true') {
        const rect = track.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = trackTop + (idx / Math.max(1, buttons.length - 1)) * scrollable * 0.88;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      setActiveStep(idx);
    });
  });

  if (!reducedMotion) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!desktopQuery.matches) return;
        const rect = track.getBoundingClientRect();
        const scrollable = track.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const raw = -rect.top / scrollable;
        if (raw < -0.1 || raw > 1.15) return;
        const progress = Math.max(0, Math.min(1, raw));
        const stepIdx = Math.min(buttons.length - 1, Math.floor(progress * buttons.length));
        if (stepIdx !== activeIndex || fill) {
          setActiveStep(stepIdx, Math.max(0.15, progress));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  setActiveStep(0, 0.25);
}

export function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Gizli sekme veya depolama kısıtlaması durumunda sessizce devam et
  }
}

export function safeStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Yoksay
  }
}
