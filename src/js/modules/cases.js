/**
 * YSNDESİGN — Vaka Çalışmaları Vitrini, Kategori Filtreleme ve <dialog> Detay Çekmecesi
 */

import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects.js';

export function initCasesShowcase() {
  const grid = document.querySelector('[data-cases-grid]');
  if (!grid) return;

  const limitAttr = Number(grid.dataset.casesLimit || 0);
  const items = limitAttr > 0 ? PROJECTS.slice(0, limitAttr) : PROJECTS;
  const filterContainer = document.querySelector('[data-cases-filters]');
  const countEl = document.querySelector('[data-cases-count]');

  // Filtre çubuğu varsa çipleri oluştur
  if (filterContainer) {
    filterContainer.innerHTML = PROJECT_CATEGORIES.map((cat, index) => {
      const count =
        cat.id === 'tumu'
          ? items.length
          : items.filter((p) => p.category === cat.id).length;
      return `
        <button
          type="button"
          class="filter-chip"
          data-filter="${cat.id}"
          aria-pressed="${index === 0 ? 'true' : 'false'}"
        >
          ${escapeHtml(cat.label)} <span class="t-mono">(${count})</span>
        </button>
      `;
    }).join('');
  }

  // Kartları oluştur
  grid.innerHTML = items.map((project) => renderCaseCard(project)).join('');
  applyBalancedSpans(Array.from(grid.querySelectorAll('.case-card')));
  updateCount(items.length, items.length);

  // Detay çekmecesini hazırla
  const drawerController = setupCaseDrawer();

  // Kart içi inceleme tetikleyicileri
  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-case]');
    if (!trigger) return;
    const caseId = trigger.dataset.openCase;
    const project = PROJECTS.find((p) => p.id === caseId);
    if (project) {
      drawerController.open(project, trigger);
    }
  });

  // Kategori filtreleme
  if (filterContainer) {
    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-chip[data-filter]');
      if (!btn) return;
      const category = btn.dataset.filter || 'tumu';

      const applyFilter = () => {
        filterContainer.querySelectorAll('.filter-chip').forEach((chip) => {
          chip.setAttribute('aria-pressed', String(chip === btn));
        });

        const cards = Array.from(grid.querySelectorAll('.case-card'));
        const visibleCards = [];

        cards.forEach((card) => {
          const match = category === 'tumu' || card.dataset.category === category;
          card.hidden = !match;
          if (match) visibleCards.push(card);
        });

        applyBalancedSpans(visibleCards, category === 'tumu');
        updateCount(visibleCards.length, items.length);
      };

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced && typeof document.startViewTransition === 'function') {
        document.startViewTransition(applyFilter);
      } else {
        applyFilter();
      }
    });
  }

  // URL üzerinden doğrudan vaka çekmecesi açma (?vaka=vision-pdf)
  const params = new URLSearchParams(window.location.search);
  const initialCaseId = params.get('vaka');
  if (initialCaseId) {
    const found = PROJECTS.find((p) => p.id === initialCaseId);
    if (found) {
      window.setTimeout(() => drawerController.open(found, null), 120);
    }
  }

  function updateCount(visible, total) {
    if (!countEl) return;
    countEl.textContent = `GÖSTERİLEN: ${String(visible).padStart(2, '0')} / ${String(total).padStart(2, '0')} VAKA`;
  }
}

function applyBalancedSpans(visibleCards, useOriginal = true) {
  const layoutClasses = [
    'case-card--featured',
    'case-card--wide',
    'case-card--narrow',
    'case-card--half'
  ];

  visibleCards.forEach((card) => {
    card.classList.remove(...layoutClasses);
  });

  if (useOriginal && visibleCards.length === PROJECTS.length) {
    visibleCards.forEach((card) => {
      const orig = card.dataset.defaultLayout;
      if (orig) card.classList.add(orig);
    });
    return;
  }

  const count = visibleCards.length;
  if (count === 1) {
    visibleCards[0].classList.add('case-card--featured');
  } else if (count === 2) {
    visibleCards[0].classList.add('case-card--wide');
    visibleCards[1].classList.add('case-card--narrow');
  } else if (count === 3) {
    visibleCards[0].classList.add('case-card--featured');
    visibleCards[1].classList.add('case-card--wide');
    visibleCards[2].classList.add('case-card--narrow');
  } else if (count === 4) {
    visibleCards[0].classList.add('case-card--wide');
    visibleCards[1].classList.add('case-card--narrow');
    visibleCards[2].classList.add('case-card--narrow');
    visibleCards[3].classList.add('case-card--wide');
  } else {
    visibleCards.forEach((card, idx) => {
      if (idx === 0) card.classList.add('case-card--featured');
      else if (idx % 2 === 1) card.classList.add('case-card--wide');
      else card.classList.add('case-card--narrow');
    });
  }
}

function renderCaseCard(project) {
  const metricsHtml = project.metrics
    .map(
      (m) => `
      <div>
        <span class="case-metric__num">${escapeHtml(m.num)}</span>
        <span class="case-metric__lbl">${escapeHtml(m.lbl)}</span>
      </div>
    `
    )
    .join('');

  const tagsHtml = project.tags
    .slice(0, 4)
    .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
    .join('');

  const briefUrl = `iletisim.html?hizmet=${encodeURIComponent(project.serviceParam)}&proje=${encodeURIComponent(project.title)}`;

  return `
    <article
      class="case-card ${project.layout}"
      data-category="${project.category}"
      data-default-layout="${project.layout}"
    >
      <div class="case-card__visual">
        ${project.svg}
      </div>
      <div class="case-card__body">
        <div>
          <div class="case-card__top">
            <span class="spec-kicker">${escapeHtml(project.code)} · ${escapeHtml(project.categoryLabel)}</span>
            <span class="t-mono" style="color: var(--ink-muted);">${escapeHtml(project.year)}</span>
          </div>
          <h3 class="t-h3" style="margin-top: 0.75rem;">${escapeHtml(project.title)}</h3>
          <p class="t-body" style="margin-top: 0.45rem; font-size: 0.93rem;">
            ${escapeHtml(project.summary)}
          </p>
        </div>

        <div>
          <div class="case-card__metrics" aria-label="Mimari performans metrikleri">
            ${metricsHtml}
          </div>
          <div class="tag-list" style="margin-top: 0.95rem;">
            ${tagsHtml}
          </div>
          <div class="case-card__footer" style="margin-top: 1.15rem;">
            <button
              type="button"
              class="btn btn--primary btn--sm"
              data-open-case="${project.id}"
              aria-haspopup="dialog"
            >
              Mimariyi İncele &rarr;
            </button>
            <a href="${briefUrl}" class="btn btn--outline btn--sm">
              Benzer Kapsam
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function setupCaseDrawer() {
  let backdrop = document.querySelector('[data-case-backdrop]');
  let dialog = document.querySelector('dialog#case-detail-drawer');

  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'case-drawer-backdrop';
    backdrop.dataset.caseBackdrop = 'true';
    document.body.appendChild(backdrop);
  }

  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'case-detail-drawer';
    dialog.className = 'case-drawer';
    dialog.setAttribute('aria-labelledby', 'case-drawer-title');
    dialog.innerHTML = `
      <div class="case-drawer__header">
        <div>
          <span class="spec-kicker" data-drawer-code>VAKA-01</span>
          <h2 class="t-h3" id="case-drawer-title" data-drawer-title style="margin-top: 0.25rem;">Vaka Başlığı</h2>
        </div>
        <button type="button" class="icon-control" data-drawer-close aria-label="Vaka inceleme çekmecesini kapat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="case-drawer__content" data-drawer-body></div>
      <div class="case-drawer__footer">
        <span class="t-mono" style="color: var(--ink-muted);" data-drawer-year>2026 · ÜRETİM MİMARİSİ</span>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <button type="button" class="btn btn--outline btn--sm" data-drawer-close>Kapat</button>
          <a href="iletisim.html" class="btn btn--signal btn--sm" data-drawer-cta>Bu Mimariyle Teklif Al &rarr;</a>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  let returnFocusEl = null;
  let isClosing = false;

  const close = () => {
    if (!dialog.open || isClosing) return;
    isClosing = true;
    dialog.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('drawer-lock');

    window.setTimeout(() => {
      if (dialog.open) {
        dialog.close();
      }
      isClosing = false;
      if (returnFocusEl && typeof returnFocusEl.focus === 'function') {
        returnFocusEl.focus();
      }
    }, 230);
  };

  const open = (project, opener) => {
    returnFocusEl = opener || document.activeElement;
    isClosing = false;

    const codeEl = dialog.querySelector('[data-drawer-code]');
    const titleEl = dialog.querySelector('[data-drawer-title]');
    const bodyEl = dialog.querySelector('[data-drawer-body]');
    const yearEl = dialog.querySelector('[data-drawer-year]');
    const ctaEl = dialog.querySelector('[data-drawer-cta]');

    if (codeEl) codeEl.textContent = `${project.code} · ${project.categoryLabel}`;
    if (titleEl) titleEl.textContent = project.title;
    if (yearEl) yearEl.textContent = `${project.year} · YSNDESİGN VAKA RAPORU`;
    if (ctaEl) {
      ctaEl.href = `iletisim.html?hizmet=${encodeURIComponent(project.serviceParam)}&proje=${encodeURIComponent(project.title)}`;
    }

    if (bodyEl) {
      bodyEl.innerHTML = `
        <p class="t-lead" style="font-size: 1.02rem;">${escapeHtml(project.subtitle)}</p>
        <div class="case-drawer__visual">
          ${project.svg}
        </div>
        <div class="case-card__metrics">
          ${project.metrics
            .map(
              (m) => `
              <div>
                <span class="case-metric__num">${escapeHtml(m.num)}</span>
                <span class="case-metric__lbl">${escapeHtml(m.lbl)}</span>
              </div>
            `
            )
            .join('')}
        </div>
        <div>
          <h3 class="t-mono" style="color: var(--accent-text); font-weight: 700;">01 / PROBLEM TANIMI</h3>
          <p class="t-body" style="margin-top: 0.45rem; font-size: 0.94rem;">${escapeHtml(project.problem)}</p>
        </div>
        <div>
          <h3 class="t-mono" style="color: var(--accent-text); font-weight: 700;">02 / MİMARİ ÇÖZÜM &amp; MÜHENDİSLİK KARARLARI</h3>
          <p class="t-body" style="margin-top: 0.45rem; font-size: 0.94rem;">${escapeHtml(project.solution)}</p>
          <ul class="case-drawer__arch-list">
            ${project.archHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 class="t-mono" style="color: var(--ink-muted); font-weight: 700;">03 / KULLANILAN TEKNOLOJİ &amp; STANDARTLAR</h3>
          <div class="tag-list" style="margin-top: 0.6rem;">
            ${project.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      `;
      bodyEl.scrollTop = 0;
    }

    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    document.body.classList.add('drawer-lock');
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      dialog.classList.add('is-open');
    });
  };

  // Native Escape ile kapanırken yumuşak çıkış animasyonunu koru
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  // Dialog çerçevesi dışına tıklanırsa kapat
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      close();
    }
  });

  backdrop.addEventListener('click', close);
  dialog.querySelectorAll('[data-drawer-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  return { open, close };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
