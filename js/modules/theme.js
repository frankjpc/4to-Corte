/**
 * Controlador de tema visual (Modo Oscuro / Modo Claro).
 */
(function (Habita) {
  'use strict';

  Habita.theme = {
    init() {
      const { byId } = Habita.utils;
      const themeToggle = byId('themeToggle');
      const themeLabel = byId('themeLabel');
      const themeIcon = byId('themeIcon');
      if (!themeToggle) return;

      themeToggle.addEventListener('change', () => {
        const isLight = themeToggle.checked;
        document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
        if (themeLabel) themeLabel.textContent = isLight ? 'Claro' : 'Oscuro';
        if (themeIcon) themeIcon.textContent = isLight ? '☀️' : '🌙';
      });
    }
  };
})((window.Habita = window.Habita || {}));
