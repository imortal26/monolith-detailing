/**
 * 4-шаговый квиз-калькулятор стоимости детейлинга:
 * Шаг 1: Класс авто -> Шаг 2: Услуга -> Шаг 3: Вилка цен + бонус -> Шаг 4: Форма захвата + Telegram.
 */

import { formatRub } from './siteConfig.js';
import { applyPhoneMask, validateForm, submitLead } from './forms.js';
import { buildMessengerUrl, trackGoal } from './analytics.js';

export function initQuiz(config) {
  const root = document.getElementById('quiz-app');
  if (!root) return;

  const state = {
    step: 1,
    carClass: 'crossover',
    serviceId: 'ppf_risk',
    messenger: 'Telegram',
    submitted: false
  };

  const getSelectedService = () =>
    config.quizMatrix.services.find((s) => s.id === state.serviceId) || config.quizMatrix.services[0];

  const getSelectedClass = () =>
    config.carClasses.find((c) => c.id === state.carClass) || config.carClasses[0];

  const getRange = () => {
    const srv = getSelectedService();
    return srv.ranges[state.carClass] || [30000, 45000];
  };

  const render = () => {
    const srv = getSelectedService();
    const car = getSelectedClass();
    const [minPrice, maxPrice] = getRange();
    const progress = (state.step / 4) * 100;

    const tgSummary = `Здравствуйте! Прошёл расчёт на сайте: ${srv.title}, класс авто — ${car.label}. Ориентир ${formatRub(minPrice)} – ${formatRub(maxPrice)}. Хочу получить точный расчёт и бонус.`;

    root.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <div class="quiz-step-info">
            <span class="quiz-step-label">Шаг ${state.step} из 4</span>
            <span class="quiz-bonus-pill">${config.forms.quizBonus}</span>
          </div>
          <div class="quiz-progress-track" aria-hidden="true">
            <div class="quiz-progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>

        ${
          state.step === 1
            ? `
          <div class="quiz-body">
            <h3 class="quiz-question">Выберите класс вашего автомобиля</h3>
            <p class="quiz-hint">От площади кузова зависит расход плёнки, керамического состава и время работы мастера.</p>
            <div class="quiz-options-grid quiz-options-3">
              ${config.carClasses
                .map(
                  (c) => `
                <button
                  type="button"
                  class="quiz-option ${state.carClass === c.id ? 'is-active' : ''}"
                  data-quiz-class="${c.id}"
                >
                  <span class="quiz-option-title">${c.label}</span>
                  <span class="quiz-option-sub">${c.hint}</span>
                </button>
              `
                )
                .join('')}
            </div>
            <div class="quiz-actions">
              <span></span>
              <button type="button" class="btn-solid-white" data-quiz-next="2">Далее: выбрать услугу →</button>
            </div>
          </div>
        `
            : ''
        }

        ${
          state.step === 2
            ? `
          <div class="quiz-body">
            <h3 class="quiz-question">Какая задача для авто сейчас приоритетна?</h3>
            <p class="quiz-hint">Класс авто: <strong>${car.label}</strong>. Можно выбрать базовый комплекс — детали скорректируем при осмотре.</p>
            <div class="quiz-options-grid quiz-options-2">
              ${config.quizMatrix.services
                .map(
                  (s) => `
                <button
                  type="button"
                  class="quiz-option ${state.serviceId === s.id ? 'is-active' : ''}"
                  data-quiz-service="${s.id}"
                >
                  <span class="quiz-option-title">${s.title}</span>
                  <span class="quiz-option-sub">${s.desc} · ${s.duration}</span>
                </button>
              `
                )
                .join('')}
            </div>
            <div class="quiz-actions">
              <button type="button" class="btn-ghost-dark" data-quiz-prev="1">← Назад</button>
              <button type="button" class="btn-solid-white" data-quiz-next="3">Показать расчёт →</button>
            </div>
          </div>
        `
            : ''
        }

        ${
          state.step === 3
            ? `
          <div class="quiz-body">
            <h3 class="quiz-question">Предварительный расчёт готов</h3>
            <div class="quiz-result-box">
              <div class="quiz-result-main">
                <span class="quiz-result-tag">${car.label} · ${srv.title}</span>
                <div class="quiz-result-price">от ${formatRub(minPrice)} до ${formatRub(maxPrice)}</div>
                <p class="quiz-result-meta">Срок работы в боксе: <strong>${srv.duration}</strong> · Материалы: LLumar / SunTek / Gyeon / Koch Chemie</p>
              </div>
              <div class="quiz-result-bonus">
                <span class="quiz-bonus-title">Бонус при записи с сайта</span>
                <p>${config.forms.quizBonus}</p>
              </div>
            </div>
            <div class="quiz-actions">
              <button type="button" class="btn-ghost-dark" data-quiz-prev="2">← Изменить услугу</button>
              <button type="button" class="btn-solid-white" data-quiz-next="4">Получить точный расчёт и зафиксировать бонус →</button>
            </div>
          </div>
        `
            : ''
        }

        ${
          state.step === 4
            ? state.submitted
              ? `
            <div class="quiz-body quiz-success-state" data-quiz-success>
              <div class="quiz-success-icon">✓</div>
              <h3 class="quiz-question">Заявка и бонус зафиксированы</h3>
              <p class="quiz-hint">Мастер уже получил параметры расчёта (${car.label} · ${srv.title}) и свяжется с вами через <strong>${state.messenger}</strong> в течение 10 минут.</p>
              <div class="quiz-actions-center">
                <a class="btn-solid-white" href="${buildMessengerUrl('telegram', config, tgSummary)}" target="_blank" rel="noopener noreferrer" data-quiz-tg>
                  Открыть Telegram с готовым расчётом →
                </a>
                <button type="button" class="btn-ghost-dark" data-quiz-reset>Рассчитать другое авто</button>
              </div>
            </div>
          `
              : `
            <div class="quiz-body">
              <h3 class="quiz-question">Куда прислать точную смету и свободные окна бокса?</h3>
              <p class="quiz-hint">Выбрано: <strong>${car.label}</strong> · <strong>${srv.title}</strong> (${formatRub(minPrice)} – ${formatRub(maxPrice)})</p>

              <form class="quiz-form" id="quiz-lead-form" novalidate>
                <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">

                <div class="quiz-messenger-switch">
                  ${['Telegram', 'WhatsApp', 'Звонок']
                    .map(
                      (m) => `
                    <button
                      type="button"
                      class="quiz-channel-btn ${state.messenger === m ? 'is-active' : ''}"
                      data-quiz-channel="${m}"
                    >${m}</button>
                  `
                    )
                    .join('')}
                </div>

                <div class="quiz-form-grid">
                  <label class="field-group">
                    <span>Телефон</span>
                    <input type="tel" name="phone" placeholder="+7 (___) ___-__-__" required autocomplete="tel">
                  </label>
                  <label class="field-group">
                    <span>Марка и модель авто (необязательно)</span>
                    <input type="text" name="carModel" placeholder="Например: BMW X5 G05">
                  </label>
                </div>

                <label class="checkbox-field">
                  <input type="checkbox" name="consent" checked>
                  <span>Согласен на обработку заявки и звонок/сообщение от мастера</span>
                </label>

                <div class="form-error" data-form-error hidden></div>

                <div class="quiz-actions">
                  <button type="button" class="btn-ghost-dark" data-quiz-prev="3">← Назад</button>
                  <div class="quiz-submit-pair">
                    <a class="btn-outline-pill" href="${buildMessengerUrl('telegram', config, tgSummary)}" target="_blank" rel="noopener noreferrer" data-quiz-tg>
                      Написать в Telegram
                    </a>
                    <button type="submit" class="btn-solid-white">Зафиксировать расчёт и бонус</button>
                  </div>
                </div>
              </form>
            </div>
          `
            : ''
        }
      </div>
    `;

    if (state.step === 4 && !state.submitted) {
      const form = root.querySelector('#quiz-lead-form');
      const phoneInput = form?.querySelector('input[name="phone"]');
      applyPhoneMask(phoneInput);

      form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const validation = validateForm(form);
        if (!validation.valid) return;

        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Отправляем...';
        }

        try {
          if (!validation.isSpam) {
            const fd = new FormData(form);
            await submitLead(
              {
                phone: String(fd.get('phone') || '').trim(),
                carModel: String(fd.get('carModel') || '').trim(),
                carClass: car.label,
                service: srv.title,
                priceRange: `${formatRub(minPrice)} – ${formatRub(maxPrice)}`,
                preferredMessenger: state.messenger,
                ctaContext: 'quiz_calculator'
              },
              config
            );
          }
          trackGoal('quiz_complete', {
            carClass: state.carClass,
            serviceId: state.serviceId,
            channel: state.messenger
          });
          state.submitted = true;
          render();
        } catch (err) {
          const errBox = form.querySelector('[data-form-error]');
          if (errBox) {
            errBox.textContent = 'Ошибка отправки. Используйте кнопку Telegram рядом.';
            errBox.hidden = false;
          }
          if (btn) {
            btn.disabled = false;
            btn.textContent = 'Зафиксировать расчёт и бонус';
          }
          console.error('[quiz] submit failed:', err);
        }
      });
    }
  };

  render();

  root.addEventListener('click', (e) => {
    const classBtn = e.target.closest('[data-quiz-class]');
    if (classBtn) {
      state.carClass = classBtn.dataset.quizClass;
      render();
      return;
    }

    const srvBtn = e.target.closest('[data-quiz-service]');
    if (srvBtn) {
      state.serviceId = srvBtn.dataset.quizService;
      render();
      return;
    }

    const channelBtn = e.target.closest('[data-quiz-channel]');
    if (channelBtn) {
      state.messenger = channelBtn.dataset.quizChannel;
      render();
      return;
    }

    const nextBtn = e.target.closest('[data-quiz-next]');
    if (nextBtn) {
      const nextStep = Number(nextBtn.dataset.quizNext);
      if (nextStep === 3) {
        trackGoal('quiz_complete', { step: 'result_viewed', carClass: state.carClass, serviceId: state.serviceId });
      }
      state.step = nextStep;
      render();
      return;
    }

    const prevBtn = e.target.closest('[data-quiz-prev]');
    if (prevBtn) {
      state.step = Number(prevBtn.dataset.quizPrev);
      render();
      return;
    }

    if (e.target.closest('[data-quiz-reset]')) {
      state.step = 1;
      state.submitted = false;
      render();
      return;
    }

    if (e.target.closest('[data-quiz-tg]')) {
      trackGoal('click_tg', { source: 'quiz', carClass: state.carClass, serviceId: state.serviceId });
    }
  });
}
