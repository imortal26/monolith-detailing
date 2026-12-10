/**
 * Интерактивный слайдер «До / После» на Pointer Events и клавиатурной навигации.
 */

export function initBeforeAfter() {
  const sliders = document.querySelectorAll('[data-before-after]');
  sliders.forEach((slider) => {
    const afterLayer = slider.querySelector('[data-ba-after]');
    const handle = slider.querySelector('[data-ba-handle]');
    if (!afterLayer || !handle) return;

    let percent = 52;
    let dragging = false;

    const update = (nextPercent) => {
      percent = Math.max(4, Math.min(96, nextPercent));
      afterLayer.style.clipPath = `inset(0 0 0 ${percent}%)`;
      handle.style.left = `${percent}%`;
      handle.setAttribute('aria-valuenow', String(Math.round(percent)));
    };

    const setFromClientX = (clientX) => {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      update(ratio);
    };

    update(percent);

    slider.addEventListener('pointerdown', (e) => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      setFromClientX(e.clientX);
    });

    const stopDrag = () => {
      dragging = false;
    };

    slider.addEventListener('pointerup', stopDrag);
    slider.addEventListener('pointercancel', stopDrag);

    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        update(percent - 4);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        update(percent + 4);
      }
    });
  });
}
