/**
 * Punto de entrada de la aplicación HABITA.
 * Inicializa módulos y enlaza controles generales del formulario.
 */
(function (Habita) {
  'use strict';

  function initFormControls() {
    const { byId } = Habita.utils;
    const form = byId('habitaForm');
    const obsInput = byId('observaciones');
    const charCounter = byId('charCounter');
    const togglePinBtn = byId('togglePin');

    if (togglePinBtn) {
      togglePinBtn.addEventListener('click', () => {
        const pin = byId('pinSeguridad');
        if (pin) pin.type = pin.type === 'password' ? 'text' : 'password';
      });
    }

    if (obsInput && charCounter) {
      obsInput.addEventListener('input', () => {
        charCounter.textContent = `${obsInput.value.length} / 300`;
      });
    }

    if (form) {
      form.addEventListener('reset', () => {
        setTimeout(() => {
          Habita.fileUpload.clear();
          if (charCounter) charCounter.textContent = '0 / 300';
          Habita.summary.update();
          Habita.toast.show('Formulario restablecido', 'accent');
        }, 20);
      });

      form.addEventListener('input', Habita.summary.update);
      form.addEventListener('change', Habita.summary.update);
    }
  }

  function bootstrap() {
    Habita.theme.init();
    Habita.fileUpload.init();
    Habita.catalogLoader.init();
    Habita.receiptModal.init();
    initFormControls();
    Habita.summary.update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})((window.Habita = window.Habita || {}));
