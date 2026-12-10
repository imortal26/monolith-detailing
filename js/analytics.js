/**
 * Аналитика (Яндекс.Метрика + reachGoal), сохранение UTM-меток и генератор ссылок мессенджеров.
 */

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const STORAGE_KEY = 'detailing_utm_params';

let activeMetrikaId = '';

export function captureUtmParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const captured = {};
    let hasNew = false;

    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) {
        captured[key] = value.trim();
        hasNew = true;
      }
    }

    if (hasNew) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }
    return getUtmParams();
  } catch {
    return {};
  }
}

export function getUtmParams() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function initAnalytics(config) {
  captureUtmParams();

  if (!window.__analyticsLog) {
    window.__analyticsLog = [];
  }

  const id = String(config?.analytics?.yandexMetrikaId || '').trim();
  if (!id || id === '00000000') {
    return;
  }

  activeMetrikaId = id;
  if (typeof window.ym === 'function') {
    return;
  }

  (function (m, e, t, r, i, k, a) {
    m[i] =
      m[i] ||
      function () {
        (m[i].a = m[i].a || []).push(arguments);
      };
    m[i].l = 1 * new Date();
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym(Number(id), 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true
  });
}

/**
 * Отправка JS-цели в Яндекс.Метрику:
 * form_submit, quiz_complete, click_phone, click_tg, click_wa
 */
export function trackGoal(goalName, params = {}) {
  const entry = {
    goal: goalName,
    params,
    utm: getUtmParams(),
    timestamp: new Date().toISOString()
  };

  if (!window.__analyticsLog) {
    window.__analyticsLog = [];
  }
  window.__analyticsLog.push(entry);

  if (activeMetrikaId && typeof window.ym === 'function') {
    try {
      window.ym(Number(activeMetrikaId), 'reachGoal', goalName, params);
    } catch (err) {
      console.warn('[analytics] ym reachGoal failed:', err);
    }
  }
}

/**
 * Формирует ссылку в Telegram или WhatsApp с предзаполненным сообщением и контекстом услуги.
 */
export function buildMessengerUrl(platform, config, customMessage = '') {
  const defaultMsg = 'Здравствуйте! Хочу рассчитать стоимость детейлинга для своего автомобиля.';
  const text = customMessage || defaultMsg;
  const encoded = encodeURIComponent(text);

  if (platform === 'telegram') {
    const username = (config?.studio?.telegramUsername || 'monolith_detailing').replace(/^@/, '');
    return `https://t.me/${username}?text=${encoded}`;
  }

  const digits = String(config?.studio?.whatsappPhone || config?.studio?.phoneRaw || '74950000000').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encoded}`;
}
