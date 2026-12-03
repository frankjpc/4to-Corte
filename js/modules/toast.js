/**
 * Controlador de notificaciones Toast (reemplaza alert nativo).
 */
(function (Habita) {
  'use strict';

  const TOAST_COLORS = {
    accent: 'var(--accent-bright)',
    success: 'var(--success)',
    danger: 'var(--danger)'
  };

  let toastTimer = null;

  Habita.toast = {
    show(message, type = 'accent') {
      const toast = document.getElementById('toast');
      const toastMsg = document.getElementById('toastMsg');
      const toastDot = document.getElementById('toastDot');
      if (!toast || !toastMsg || !toastDot) return;

      toastMsg.textContent = message;
      toastDot.style.backgroundColor = TOAST_COLORS[type] || TOAST_COLORS.accent;
      toast.classList.add('show');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }
  };
})((window.Habita = window.Habita || {}));
