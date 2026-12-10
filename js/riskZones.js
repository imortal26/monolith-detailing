/**
 * Интерактивный блок «Зоны риска»:
 * переключатель класса авто (Седан / Кроссовер / Внедорожник),
 * 3 карточки пакетов (Стандарт / Оптима / Максимум) и интерактивная SVG-схема кузова.
 */

import { formatRub } from './siteConfig.js';
import { buildMessengerUrl, trackGoal } from './analytics.js';

const PACKAGE_ICONS = {
  standard: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8-4-1.6-7-5.3-7-9.8V6l7-3z"/></svg>`,
  optima: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8-4-1.6-7-5.3-7-9.8V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
  maximum: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/></svg>`
};

const ZONE_LABELS = {
  bumper: 'Передний бампер',
  hood_strip: 'Полоса капота 50 см',
  hood_full: 'Капот целиком',
  fenders_full: 'Передние крылья',
  headlights: 'Передняя оптика',
  mirrors: 'Зеркала',
  pillars: 'Стойки лобового',
  roof_strip: 'Полоса на крышу',
  handles: 'Под ручками',
  doors: 'Двери и пороги',
  rear: 'Задние крылья и бампер',
  roof_full: 'Крыша целиком'
};

export function initRiskZones(config, openModal) {
  const root = document.getElementById('risk-zones-app');
  if (!root) return;

  let activeClass = 'sedan';
  let activePackage = 'optima';

  const packagesOrder = ['standard', 'optima', 'maximum'];

  const renderSvgCar = (selectedZones) => {
    const isActive = (z) => (selectedZones.includes(z) ? 'is-protected' : '');
    const hoodActive = selectedZones.includes('hood_full')
      ? 'is-protected'
      : selectedZones.includes('hood_strip')
        ? 'is-strip'
        : '';

    return `
      <div class="rz-diagram-panel">
        <div class="rz-diagram-head">
          <div>
            <span class="rz-diagram-label">Карта защиты кузова</span>
            <strong class="rz-diagram-title" data-rz-diagram-title>Пакет «${config.riskPackages[activePackage].name}»</strong>
          </div>
          <div class="rz-diagram-legend">
            <span><i class="rz-dot rz-dot-active"></i>Защищено полиуретаном</span>
            <span><i class="rz-dot"></i>Без плёнки</span>
          </div>
        </div>

        <div class="rz-diagram-body">
          <svg class="rz-car-svg" viewBox="0 0 640 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема зон защиты автомобиля полиуретановой плёнкой">
            <!-- Базовый силуэт автомобиля (вид сверху, перед слева) -->
            <path d="M62 72 C76 42, 120 34, 195 34 L460 34 C535 34, 578 48, 592 84 C598 106, 598 134, 592 156 C578 192, 535 206, 460 206 L195 206 C120 206, 76 198, 62 168 C52 140, 52 100, 62 72 Z" fill="#101114" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>

            <!-- Задний бампер и крылья -->
            <path id="zone-rear" class="car-zone ${isActive('rear')}" d="M480 38 L545 44 C570 50, 586 72, 590 96 L590 144 C586 168, 570 190, 545 196 L480 202 L480 176 L532 172 C548 164, 554 146, 554 120 C554 94, 548 76, 532 68 L480 64 Z"/>

            <!-- Крыша -->
            <rect id="zone-roof-full" class="car-zone ${isActive('roof_full')}" x="292" y="64" width="166" height="112" rx="14"/>

            <!-- Двери -->
            <path id="zone-doors" class="car-zone ${isActive('doors')}" d="M220 38 L474 38 L474 58 L220 58 Z M220 182 L474 182 L474 202 L220 202 Z"/>

            <!-- Полоса на крышу -->
            <rect id="zone-roof-strip" class="car-zone ${isActive('roof_strip') || isActive('roof_full')}" x="274" y="64" width="18" height="112" rx="3"/>

            <!-- Лобовое стекло (не оклеивается) -->
            <path d="M214 64 L272 64 L272 176 L214 176 C206 140, 206 100, 214 64 Z" fill="#070809" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>

            <!-- Стойки лобового стекла -->
            <path id="zone-pillars" class="car-zone ${isActive('pillars')}" d="M212 56 L276 58 L276 66 L212 64 Z M212 176 L276 174 L276 182 L212 184 Z"/>

            <!-- Передние крылья -->
            <path id="zone-fenders" class="car-zone ${isActive('fenders_full')}" d="M98 42 L216 38 L216 62 L108 66 Z M98 198 L216 202 L216 178 L108 174 Z"/>

            <!-- Капот -->
            <path id="zone-hood" class="car-zone ${hoodActive}" d="M98 68 L208 65 L208 175 L98 172 C88 140, 88 100, 98 68 Z"/>

            <!-- Полоса капота для пакета Стандарт -->
            <path id="zone-hood-strip" class="car-zone ${selectedZones.includes('hood_strip') && !selectedZones.includes('hood_full') ? 'is-protected' : ''}" d="M98 68 L138 67 L138 173 L98 172 C88 140, 88 100, 98 68 Z"/>

            <!-- Передний бампер -->
            <path id="zone-bumper" class="car-zone ${isActive('bumper')}" d="M62 72 C70 50, 86 42, 98 42 L98 198 C86 198, 70 190, 62 168 C52 140, 52 100, 62 72 Z"/>

            <!-- Передние фары -->
            <path id="zone-headlights" class="car-zone ${isActive('headlights')}" d="M66 64 L96 50 L102 64 L72 78 Z M66 176 L96 190 L102 176 L72 162 Z"/>

            <!-- Зеркала -->
            <rect id="zone-mirrors" class="car-zone ${isActive('mirrors')}" x="218" y="22" width="22" height="14" rx="5"/>
            <rect class="car-zone ${isActive('mirrors')}" x="218" y="204" width="22" height="14" rx="5"/>

            <!-- Зоны под ручками -->
            <rect id="zone-handles" class="car-zone ${isActive('handles')}" x="312" y="44" width="18" height="7" rx="3"/>
            <rect class="car-zone ${isActive('handles')}" x="412" y="44" width="18" height="7" rx="3"/>
            <rect class="car-zone ${isActive('handles')}" x="312" y="189" width="18" height="7" rx="3"/>
            <rect class="car-zone ${isActive('handles')}" x="412" y="189" width="18" height="7" rx="3"/>

            <!-- Заднее стекло -->
            <path d="M462 66 L520 72 C530 98, 530 142, 520 168 L462 174 Z" fill="#070809" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
          </svg>

          <div class="rz-zone-tags">
            ${selectedZones
              .map((z) => `<span class="rz-zone-tag">${ZONE_LABELS[z] || z}</span>`)
              .join('')}
          </div>
        </div>
      </div>
    `;
  };

  const render = () => {
    const classObj = config.carClasses.find((c) => c.id === activeClass) || config.carClasses[0];
    const currentZones = config.riskPackages[activePackage]?.zones || [];

    root.innerHTML = `
      <div class="rz-header-bar">
        <div class="rz-title-group">
          <span class="pill-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8-4-1.6-7-5.3-7-9.8V6l7-3z"/></svg>
            Пакеты защиты PPF
          </span>
          <h2 class="section-title">Зоны риска полиуретаном</h2>
        </div>

        <div class="segmented-control" role="tablist" aria-label="Класс автомобиля">
          ${config.carClasses
            .map(
              (c) => `
            <button
              type="button"
              class="segmented-btn ${c.id === activeClass ? 'is-active' : ''}"
              data-car-class="${c.id}"
              role="tab"
              aria-selected="${c.id === activeClass}"
            >${c.label}</button>
          `
            )
            .join('')}
        </div>

        <p class="rz-header-note">
          Используем антигравийный полиуретан LLumar и SunTek толщиной 190–200 мкм с самовосстанавливающимся топ-слоем.
        </p>
      </div>

      ${renderSvgCar(currentZones)}

      <div class="rz-cards-grid">
        ${packagesOrder
          .map((pkgKey) => {
            const pkg = config.riskPackages[pkgKey];
            const price = pkg.prices[activeClass] || pkg.prices.sedan;
            const isSelected = pkgKey === activePackage;
            const isFeatured = Boolean(pkg.featured);

            return `
              <article
                class="rz-card ${isFeatured ? 'is-featured' : ''} ${isSelected ? 'is-selected' : ''}"
                data-pkg-card="${pkgKey}"
                tabindex="0"
              >
                <div class="rz-card-top">
                  <div class="rz-icon-box" aria-hidden="true">${PACKAGE_ICONS[pkgKey]}</div>
                  <div class="rz-price-wrap">
                    <span class="rz-price-value" data-rz-price="${pkgKey}">от ${formatRub(price)}</span>
                    <span class="rz-price-meta">/ ${pkg.duration}</span>
                  </div>
                </div>

                <div class="rz-card-heading">
                  <div class="rz-card-title-row">
                    <h3>${pkg.name}</h3>
                    ${pkg.badge ? `<span class="rz-pkg-badge ${isFeatured ? 'is-featured' : ''}">${pkg.badge}</span>` : ''}
                  </div>
                  <p class="rz-card-subtitle">${pkg.subtitle}</p>
                </div>

                <button
                  type="button"
                  class="rz-card-cta ${isFeatured ? 'btn-solid-white' : 'btn-dark-surface'}"
                  data-pkg-cta="${pkgKey}"
                >
                  Зафиксировать пакет ${pkg.name} →
                </button>

                <div class="rz-card-divider"></div>

                <div class="rz-card-list-title">Что входит (${pkg.film}):</div>
                <ul class="rz-feature-list">
                  ${pkg.features
                    .map(
                      (feat) => `
                    <li>
                      <span class="rz-check" aria-hidden="true">✓</span>
                      <span>${feat}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </article>
            `;
          })
          .join('')}
      </div>

      <div class="rz-footer-actions">
        <a
          class="btn-outline-pill"
          href="${buildMessengerUrl('telegram', config, `Здравствуйте! Подскажите по пакету «${config.riskPackages[activePackage].name}» для класса «${classObj.label}» (от ${formatRub(config.riskPackages[activePackage].prices[activeClass])}).`)}"
          target="_blank"
          rel="noopener noreferrer"
          data-rz-tg
        >
          Уточнить расчёт в Telegram
        </a>
      </div>
    `;
  };

  render();

  root.addEventListener('click', (e) => {
    const classBtn = e.target.closest('[data-car-class]');
    if (classBtn) {
      activeClass = classBtn.dataset.carClass;
      render();
      return;
    }

    const ctaBtn = e.target.closest('[data-pkg-cta]');
    if (ctaBtn) {
      e.stopPropagation();
      const pkgKey = ctaBtn.dataset.pkgCta;
      activePackage = pkgKey;
      const pkg = config.riskPackages[pkgKey];
      const classObj = config.carClasses.find((c) => c.id === activeClass) || config.carClasses[0];
      const price = formatRub(pkg.prices[activeClass]);

      openModal({
        title: `Пакет «${pkg.name}» (${classObj.label})`,
        subtitle: `Предварительная стоимость: от ${price} · ${pkg.film} · срок ${pkg.duration}. Оставьте телефон для записи и замера ЛКП.`,
        ctaContext: `risk_package_${pkgKey}`,
        preselectedService: 'ppf',
        customSummary: `Пакет PPF «${pkg.name}» · ${classObj.label} · от ${price}`
      });
      return;
    }

    const tgLink = e.target.closest('[data-rz-tg]');
    if (tgLink) {
      trackGoal('click_tg', { source: 'risk_zones', package: activePackage, carClass: activeClass });
      return;
    }

    const card = e.target.closest('[data-pkg-card]');
    if (card) {
      activePackage = card.dataset.pkgCard;
      render();
    }
  });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-pkg-card]');
      if (card && document.activeElement === card) {
        e.preventDefault();
        activePackage = card.dataset.pkgCard;
        render();
      }
    }
  });
}
