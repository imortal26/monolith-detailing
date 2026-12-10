/**
 * Точка входа лендинга: загрузка конфига, рендер динамических блоков,
 * инициализация квиза, зон риска, слайдера «До/После», модалок и мобильной панели.
 */

import { loadSiteConfig, formatRub } from './siteConfig.js';
import { initAnalytics, trackGoal, buildMessengerUrl } from './analytics.js';
import { initModals } from './forms.js';
import { initRiskZones } from './riskZones.js';
import { initQuiz } from './quiz.js';
import { initBeforeAfter } from './beforeAfter.js';

function renderStudioData(config) {
  const { studio } = config;

  document.querySelectorAll('[data-studio-name]').forEach((el) => {
    el.textContent = studio.name;
  });
  document.querySelectorAll('[data-studio-tagline]').forEach((el) => {
    el.textContent = studio.tagline;
  });
  document.querySelectorAll('[data-studio-address]').forEach((el) => {
    el.textContent = `${studio.city}, ${studio.address}`;
  });
  document.querySelectorAll('[data-studio-hours]').forEach((el) => {
    el.textContent = studio.workingHours;
  });
  document.querySelectorAll('[data-studio-legal]').forEach((el) => {
    el.textContent = studio.legalNote;
  });

  document.querySelectorAll('[data-phone-link]').forEach((el) => {
    el.href = `tel:${studio.phoneRaw}`;
    if (el.hasAttribute('data-phone-text')) {
      el.textContent = studio.phoneDisplay;
    }
  });

  document.querySelectorAll('[data-tg-link]').forEach((el) => {
    const msg = el.dataset.tgMessage || '';
    el.href = buildMessengerUrl('telegram', config, msg);
  });

  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    const msg = el.dataset.waMessage || '';
    el.href = buildMessengerUrl('whatsapp', config, msg);
  });

  document.querySelectorAll('[data-navigator-link]').forEach((el) => {
    el.href = studio.navigatorUrl;
  });
}

function renderServices(config) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  grid.innerHTML = config.services
    .map(
      (srv) => `
      <article class="service-card" data-service-id="${srv.id}">
        <div class="service-media">
          <img src="${srv.image}" alt="${srv.title}" loading="lazy" width="640" height="480">
        </div>
        <div class="service-body">
          <div class="service-meta-row">
            <span class="service-materials">${srv.materials}</span>
            <span class="service-duration">${srv.duration}</span>
          </div>
          <div class="service-title-row">
            <h3>${srv.title}</h3>
            <button
              type="button"
              class="service-switch"
              data-open-modal
              data-modal-title="Расчёт: ${srv.title}"
              data-modal-subtitle="Ориентировочная цена от ${formatRub(srv.priceFrom)} · срок ${srv.duration}. Уточним смету под ваш автомобиль."
              data-modal-context="service_${srv.id}"
              data-modal-service="${srv.id}"
              data-modal-summary="${srv.title} (от ${formatRub(srv.priceFrom)})"
              aria-label="Рассчитать стоимость: ${srv.title}"
              title="Рассчитать стоимость"
            ></button>
          </div>
          <p class="service-subtitle">${srv.subtitle}</p>
          <ul class="service-bullets">
            ${srv.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
          <div class="service-footer">
            <span class="service-price">от ${formatRub(srv.priceFrom)}</span>
            <button
              type="button"
              class="service-link-btn"
              data-open-modal
              data-modal-title="Расчёт: ${srv.title}"
              data-modal-subtitle="Ориентировочная цена от ${formatRub(srv.priceFrom)} · срок ${srv.duration}. Оставьте телефон для расчёта."
              data-modal-context="service_${srv.id}"
              data-modal-service="${srv.id}"
              data-modal-summary="${srv.title} (от ${formatRub(srv.priceFrom)})"
            >Рассчитать →</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderCases(config) {
  const grid = document.getElementById('cases-grid');
  if (!grid) return;

  grid.innerHTML = config.cases
    .map(
      (item) => `
      <article class="case-card">
        <div class="case-media">
          <img src="${item.image}" alt="${item.car} — ${item.service}" loading="lazy" width="640" height="480">
        </div>
        <div class="case-body">
          <div class="case-head">
            <h3>${item.car}</h3>
            <span class="case-price">${item.price}</span>
          </div>
          <p class="case-service">${item.service}</p>
          <p class="case-note">${item.note}</p>
          <div class="case-specs">
            <span><strong>Материалы:</strong> ${item.materials}</span>
            <span><strong>Срок:</strong> ${item.duration}</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderBoxAndReviews(config) {
  const boxGrid = document.getElementById('box-features-grid');
  if (boxGrid) {
    boxGrid.innerHTML = config.boxFeatures
      .map(
        (feat) => `
        <article class="box-feature-card">
          <h3>${feat.title}</h3>
          <p>${feat.desc}</p>
        </article>
      `
      )
      .join('');
  }

  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewsGrid) {
    reviewsGrid.innerHTML = config.reviews
      .map(
        (rev) => `
        <article class="review-card">
          <div class="review-top">
            <div>
              <strong>${rev.author}</strong>
              <span class="review-car">${rev.car}</span>
            </div>
            <span class="review-source">${rev.source}</span>
          </div>
          <p class="review-text">«${rev.text}»</p>
        </article>
      `
      )
      .join('');
  }

  const faqRoot = document.getElementById('faq-list');
  if (faqRoot) {
    faqRoot.innerHTML = config.faq
      .map(
        (item, index) => `
        <div class="faq-item ${index === 0 ? 'is-open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${index === 0}">
            <span>${item.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel">
            <p>${item.a}</p>
          </div>
        </div>
      `
      )
      .join('');

    faqRoot.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  }
}

function bindAnalyticsClicks() {
  document.addEventListener('click', (e) => {
    const phoneLink = e.target.closest('[data-phone-link]');
    if (phoneLink) {
      trackGoal('click_phone', { source: phoneLink.dataset.source || 'page' });
      return;
    }

    const tgLink = e.target.closest('[data-tg-link]');
    if (tgLink) {
      trackGoal('click_tg', { source: tgLink.dataset.source || 'page' });
      return;
    }

    const waLink = e.target.closest('[data-wa-link]');
    if (waLink) {
      trackGoal('click_wa', { source: waLink.dataset.source || 'page' });
    }
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(drawer.hidden);
  });

  drawer.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('[data-open-modal]') || e.target.closest('[data-close-drawer]')) {
      setOpen(false);
    }
  });
}

async function bootstrap() {
  const config = await loadSiteConfig();
  window.__siteConfig = config;

  initAnalytics(config);
  renderStudioData(config);
  renderServices(config);
  renderCases(config);
  renderBoxAndReviews(config);

  const { openModal } = initModals(config);
  initRiskZones(config, openModal);
  initQuiz(config);
  initBeforeAfter();
  initMobileMenu();
  bindAnalyticsClicks();
}

document.addEventListener('DOMContentLoaded', bootstrap);
