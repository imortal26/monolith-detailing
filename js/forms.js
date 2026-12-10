/**
 * Маска телефона, валидация, защита от спама (honeypot), отправка заявок и контекстные модальные окна.
 */

import { getUtmParams, trackGoal, buildMessengerUrl } from './analytics.js';

export function formatPhoneDigits(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';

  if (digits[0] === '8') {
    digits = '7' + digits.slice(1);
  } else if (digits[0] === '9') {
    digits = '7' + digits;
  } else if (digits[0] !== '7') {
    digits = '7' + digits;
  }

  digits = digits.slice(0, 11);

  let formatted = '+7';
  if (digits.length > 1) {
    formatted += ' (' + digits.slice(1, 4);
  }
  if (digits.length >= 4) {
    formatted += ')';
  }
  if (digits.length > 4) {
    formatted += ' ' + digits.slice(4, 7);
  }
  if (digits.length > 7) {
    formatted += '-' + digits.slice(7, 9);
  }
  if (digits.length > 9) {
    formatted += '-' + digits.slice(9, 11);
  }
  return formatted;
}

export function extractPhoneDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

export function applyPhoneMask(input) {
  if (!input || input.dataset.maskBound === 'true') return;
  input.dataset.maskBound = 'true';

  const onInput = () => {
    const formatted = formatPhoneDigits(input.value);
    input.value = formatted;
    if (input.classList.contains('is-invalid') && extractPhoneDigits(formatted).length === 11) {
      input.classList.remove('is-invalid');
    }
  };

  input.addEventListener('focus', () => {
    if (!input.value.trim()) {
      input.value = '+7 (';
    }
  });

  input.addEventListener('blur', () => {
    if (input.value === '+7 (' || input.value === '+7') {
      input.value = '';
    }
  });

  input.addEventListener('input', onInput);
  input.addEventListener('paste', () => {
    setTimeout(onInput, 0);
  });
}

export function validateForm(form) {
  const errorBox = form.querySelector('[data-form-error]');
  const phoneInput = form.querySelector('input[name="phone"]');
  const consentInput = form.querySelector('input[name="consent"]');
  const honeypot = form.querySelector('input[name="website"]');

  if (errorBox) {
    errorBox.textContent = '';
    errorBox.hidden = true;
  }

  // Honeypot: если бот заполнил скрытое поле, тихо имитируем успех
  if (honeypot && honeypot.value.trim() !== '') {
    return { valid: true, isSpam: true };
  }

  const digits = extractPhoneDigits(phoneInput?.value || '');
  if (digits.length !== 11) {
    if (phoneInput) {
      phoneInput.classList.add('is-invalid');
      phoneInput.focus();
    }
    if (errorBox) {
      errorBox.textContent = 'Введите корректный номер телефона в формате +7 (___) ___-__-__';
      errorBox.hidden = false;
    }
    return { valid: false, isSpam: false };
  }

  if (consentInput && !consentInput.checked) {
    if (errorBox) {
      errorBox.textContent = 'Подтвердите согласие на обработку заявки.';
      errorBox.hidden = false;
    }
    return { valid: false, isSpam: false };
  }

  return { valid: true, isSpam: false };
}

export async function submitLead(payload, config) {
  const fullPayload = {
    ...payload,
    utm: getUtmParams(),
    pageUrl: window.location.href,
    submittedAt: new Date().toISOString()
  };

  if (!window.__submittedLeads) {
    window.__submittedLeads = [];
  }
  window.__submittedLeads.push(fullPayload);

  const endpointUrl = String(config?.forms?.endpointUrl || '').trim();
  const web3Key = String(config?.forms?.web3FormsAccessKey || '').trim();

  if (endpointUrl) {
    const response = await fetch(endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fullPayload)
    });
    if (!response.ok) {
      throw new Error(`Form endpoint error: ${response.status}`);
    }
  } else if (web3Key) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3Key,
        subject: `Новая заявка: ${fullPayload.ctaContext || 'Детейлинг'}`,
        ...fullPayload
      })
    });
    if (!response.ok) {
      throw new Error(`Web3Forms error: ${response.status}`);
    }
  } else {
    // Реалистичный демо-режим, если эндпоинт ещё не подключен
    await new Promise((resolve) => setTimeout(resolve, 260));
  }

  trackGoal('form_submit', {
    context: fullPayload.ctaContext || 'default',
    service: fullPayload.service || ''
  });

  return fullPayload;
}

let activeModalState = null;

export function initModals(config) {
  const modal = document.getElementById('lead-modal');
  const privacyModal = document.getElementById('privacy-modal');
  if (!modal) return { openModal: () => {} };

  const titleEl = modal.querySelector('[data-modal-title]');
  const subtitleEl = modal.querySelector('[data-modal-subtitle]');
  const contextBadgeEl = modal.querySelector('[data-modal-context]');
  const serviceSelect = modal.querySelector('select[name="service"]');
  const form = modal.querySelector('form');
  const successBox = modal.querySelector('[data-modal-success]');
  const tgBtn = modal.querySelector('[data-modal-tg]');
  const phoneInput = modal.querySelector('input[name="phone"]');

  applyPhoneMask(phoneInput);

  const closeModal = (targetModal) => {
    if (!targetModal) return;
    targetModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (activeModalState?.opener) {
      activeModalState.opener.focus();
      activeModalState = null;
    }
  };

  const openModal = ({
    title = 'Запись на осмотр в бокс',
    subtitle = 'Подберём оптимальный комплекс защиты под ваше авто и зафиксируем точную смету.',
    ctaContext = 'inspection',
    preselectedService = '',
    customSummary = ''
  } = {}) => {
    activeModalState = {
      opener: document.activeElement,
      ctaContext,
      customSummary
    };

    if (titleEl) titleEl.textContent = title;
    if (subtitleEl) subtitleEl.textContent = subtitle;
    if (contextBadgeEl) contextBadgeEl.textContent = customSummary || 'Без навязанных услуг · Осмотр 15 минут';

    if (form) {
      form.hidden = false;
      form.reset();
      const ctxInput = form.querySelector('input[name="ctaContext"]');
      const summaryInput = form.querySelector('input[name="summary"]');
      if (ctxInput) ctxInput.value = ctaContext;
      if (summaryInput) summaryInput.value = customSummary;
      const err = form.querySelector('[data-form-error]');
      if (err) {
        err.textContent = '';
        err.hidden = true;
      }
    }
    if (successBox) successBox.hidden = true;

    if (serviceSelect && preselectedService) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value === preselectedService || opt.textContent.includes(preselectedService)
      );
      if (match) serviceSelect.value = match.value;
    }

    if (tgBtn) {
      const msg = customSummary
        ? `Здравствуйте! Интересует: ${customSummary}`
        : `Здравствуйте! Хочу записаться в бокс (${title}).`;
      tgBtn.href = buildMessengerUrl('telegram', config, msg);
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    setTimeout(() => {
      phoneInput?.focus();
    }, 30);
  };

  // Закрытие по клику на оверлей и кнопку закрытия
  [modal, privacyModal].forEach((m) => {
    if (!m) return;
    m.addEventListener('click', (e) => {
      if (e.target === m || e.target.closest('[data-close-modal]')) {
        closeModal(m);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) closeModal(modal);
      if (privacyModal && !privacyModal.hidden) closeModal(privacyModal);
    }
  });

  if (tgBtn) {
    tgBtn.addEventListener('click', () => {
      trackGoal('click_tg', { source: 'modal' });
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const validation = validateForm(form);
      if (!validation.valid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn?.textContent || '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправляем...';
      }

      try {
        if (!validation.isSpam) {
          const formData = new FormData(form);
          await submitLead(
            {
              name: String(formData.get('name') || '').trim(),
              phone: String(formData.get('phone') || '').trim(),
              carModel: String(formData.get('carModel') || '').trim(),
              service: String(formData.get('service') || '').trim(),
              ctaContext: String(formData.get('ctaContext') || 'modal'),
              summary: String(formData.get('summary') || '')
            },
            config
          );
        }
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      } catch (err) {
        const errBox = form.querySelector('[data-form-error]');
        if (errBox) {
          errBox.textContent = 'Не удалось отправить заявку. Напишите нам в Telegram или позвоните.';
          errBox.hidden = false;
        }
        console.error('[forms] submit failed:', err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }

  // Привязка всех триггеров [data-open-modal]
  document.addEventListener('click', (e) => {
    const privacyBtn = e.target.closest('[data-open-privacy]');
    if (privacyBtn && privacyModal) {
      e.preventDefault();
      activeModalState = { opener: privacyBtn };
      privacyModal.hidden = false;
      document.body.classList.add('modal-open');
      return;
    }

    const trigger = e.target.closest('[data-open-modal]');
    if (!trigger) return;
    e.preventDefault();
    openModal({
      title: trigger.dataset.modalTitle || 'Запись на осмотр в бокс',
      subtitle: trigger.dataset.modalSubtitle || 'Оставьте телефон — мастер перезвонит в течение 10 минут и сориентирует по окнам.',
      ctaContext: trigger.dataset.modalContext || 'cta',
      preselectedService: trigger.dataset.modalService || '',
      customSummary: trigger.dataset.modalSummary || ''
    });
  });

  return { openModal, closeModal };
}
