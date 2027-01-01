/**
 * YSNDESİGN — Ana Giriş Modülü (MPA Ortak Orkestratör)
 */

import {
  initTheme,
  initMobileNav,
  initStudioStatus,
  initDynamicYearAndCopy,
  initScrollReveal,
  initHeroXray,
  initScrollArchitecture
} from './modules/core-ui.js';
import { initCasesShowcase } from './modules/cases.js';
import { initServicesPage } from './modules/services-simulator.js';
import { initFormsAndAccordions } from './modules/forms.js';

function boot() {
  initTheme();
  initMobileNav();
  initStudioStatus();
  initDynamicYearAndCopy();
  initHeroXray();
  initScrollArchitecture();
  initCasesShowcase();
  initServicesPage();
  initFormsAndAccordions();
  initScrollReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
