/**
 * Validación de envío, animación shake en errores y Modal de Comprobante Digital.
 */
(function (Habita) {
  'use strict';

  function buildReceiptHtml(form) {
    const { byId, formatUSD, calculateFinancials, escapeHtml } = Habita.utils;
    const { precio, pct, inicial, saldo } = calculateFinancials(
      byId('precioVivienda').value,
      byId('porcentajeInicial').value
    );

    const amenidades = Array.from(form.querySelectorAll('input[name="amenidades"]:checked')).map(
      (c) => c.value
    );
    const colorHex = byId('colorAcabado').value.toUpperCase();
    const tipoVivienda = form.querySelector('input[name="tipoVivienda"]:checked')?.value || '—';
    const modalidadPago = form.querySelector('input[name="modalidadPago"]:checked')?.value || '—';
    const filesCount = Habita.fileUpload.getFiles().length;

    const amenitiesHtml = amenidades.length
      ? amenidades
          .map((a) => `<span class="px-2 py-0.5 rounded border divider-subtle">${escapeHtml(a)}</span>`)
          .join('')
      : 'Ninguna';

    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border surface-input">
        <div><span class="text-xs block theme-text-muted">Comprador</span><strong>${escapeHtml(byId('nombreCompleto').value)}</strong></div>
        <div><span class="text-xs block theme-text-muted">Documento</span><strong class="font-mono-num">${escapeHtml(byId('documentoId').value)}</strong></div>
        <div><span class="text-xs block theme-text-muted">Correo</span><span>${escapeHtml(byId('correo').value)}</span></div>
        <div><span class="text-xs block theme-text-muted">Teléfono</span><span class="font-mono-num">${escapeHtml(byId('telefono').value)}</span></div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border surface-input">
        <div><span class="text-xs block theme-text-muted">Vivienda</span><strong>${escapeHtml(tipoVivienda)} · ${escapeHtml(byId('nivelAcabado').value)}</strong></div>
        <div><span class="text-xs block theme-text-muted">Ubicación</span><span>${escapeHtml(byId('urbanizacion').value)}, ${escapeHtml(byId('zonaUbicacion').value)}</span></div>
        <div><span class="text-xs block theme-text-muted">Distribución</span><span class="font-mono-num">${escapeHtml(byId('habitaciones').value)}H · ${escapeHtml(byId('banos').value)}B · ${escapeHtml(byId('estacionamientos').value)}E · ${escapeHtml(byId('areaM2').value)}m²</span></div>
        <div class="flex items-center gap-2">
          <span class="w-5 h-5 rounded-md border swatch-preview" style="background-color: ${escapeHtml(colorHex)};"></span>
          <div><span class="text-xs block theme-text-muted">Color Acabado</span><span class="font-mono-num">${escapeHtml(colorHex)}</span></div>
        </div>
        <div class="sm:col-span-2">
          <span class="text-xs block mb-1 theme-text-muted">Amenidades</span>
          <div class="flex flex-wrap gap-1.5 text-xs">${amenitiesHtml}</div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3 p-4 rounded-xl border text-center surface-accent-soft">
        <div><span class="text-[11px] block theme-text-secondary">Precio Total</span><strong class="font-mono-num text-sm sm:text-base">${formatUSD(precio)}</strong></div>
        <div><span class="text-[11px] block theme-text-secondary">Inicial (${pct}%)</span><strong class="font-mono-num text-sm sm:text-base theme-text-success">${formatUSD(inicial)}</strong></div>
        <div><span class="text-[11px] block theme-text-secondary">Saldo</span><strong class="font-mono-num text-sm sm:text-base theme-text-accent">${formatUSD(saldo)}</strong></div>
      </div>

      <div class="text-xs flex flex-wrap justify-between gap-2 theme-text-secondary">
        <span>Modalidad: <strong>${escapeHtml(modalidadPago)}</strong></span>
        <span>Firma: <strong class="font-mono-num">${escapeHtml(byId('fechaFirma').value)} ${escapeHtml(byId('horaVisita').value)}</strong></span>
        <span>Adjuntos: <strong>${filesCount} archivo(s)</strong></span>
      </div>
    `;
  }

  function handleInvalidFields(invalidFields) {
    const { byId } = Habita.utils;
    invalidFields.forEach((field) => {
      const target = field.id === 'aceptaTerminos' ? byId('termsBox') : field;
      if (!target) return;
      target.classList.add('shake-error');
      setTimeout(() => target.classList.remove('shake-error'), 500);
    });
    invalidFields[0].focus();
    Habita.toast.show(`Faltan ${invalidFields.length} campo(s) obligatorio(s) por completar`, 'danger');
  }

  Habita.receiptModal = {
    init() {
      const { byId } = Habita.utils;
      const form = byId('habitaForm');
      const modal = byId('receiptModal');
      const receiptCode = byId('receiptCode');
      const receiptBody = byId('receiptBody');
      if (!form || !modal) return;

      const closeModal = () => modal.classList.remove('open');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.querySelectorAll('.shake-error').forEach((el) => el.classList.remove('shake-error'));

        const invalidFields = Array.from(form.querySelectorAll(':invalid'));
        if (invalidFields.length > 0) {
          handleInvalidFields(invalidFields);
          return;
        }

        const expId = `EXP-HAB-${Math.floor(100000 + Math.random() * 900000)}`;
        receiptCode.textContent = expId;
        receiptBody.innerHTML = buildReceiptHtml(form);
        modal.classList.add('open');
      });

      byId('closeModalBtn')?.addEventListener('click', closeModal);
      byId('doneReceiptBtn')?.addEventListener('click', closeModal);
      byId('printReceiptBtn')?.addEventListener('click', () => window.print());
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
  };
})((window.Habita = window.Habita || {}));
