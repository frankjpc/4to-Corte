/**
 * Funciones utilitarias de formato, cálculo y seguridad DOM.
 */
(function (Habita) {
  'use strict';

  const usdFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  const HTML_ENTITIES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  Habita.utils = {
    byId(id) {
      return document.getElementById(id);
    },

    formatUSD(value) {
      return usdFormatter.format(Number(value) || 0);
    },

    calculateFinancials(precio, pct) {
      const cleanPrecio = Number(precio) || 0;
      const cleanPct = Number(pct) || 0;
      const inicial = Math.round(cleanPrecio * (cleanPct / 100));
      const saldo = cleanPrecio - inicial;
      return { precio: cleanPrecio, pct: cleanPct, inicial, saldo };
    },

    escapeHtml(value) {
      return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ENTITIES[ch]);
    }
  };
})((window.Habita = window.Habita || {}));
