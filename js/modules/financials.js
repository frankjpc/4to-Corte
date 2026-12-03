/**
 * Cálculo financiero en tiempo real, indicador <meter>, barra <progress> y panel lateral.
 */
(function (Habita) {
  'use strict';

  function updateMeter(pct) {
    const { byId } = Habita.utils;
    const solidezMeter = byId('solidezMeter');
    const meterLabel = byId('meterLabel');
    if (!solidezMeter || !meterLabel) return;

    solidezMeter.value = pct;
    if (pct < 25) {
      meterLabel.textContent = 'Baja';
      meterLabel.style.color = 'var(--danger)';
    } else if (pct < 50) {
      meterLabel.textContent = 'Media';
      meterLabel.style.color = 'var(--warning)';
    } else {
      meterLabel.textContent = 'Óptima';
      meterLabel.style.color = 'var(--success)';
    }
  }

  function updateProgress() {
    const { byId } = Habita.utils;
    const progressEl = byId('formProgress');
    const progressPercent = byId('progressPercent');
    const progressHint = byId('progressHint');
    if (!progressEl || !progressPercent || !progressHint) return;

    const requiredIds = Habita.REQUIRED_FIELD_IDS;
    let completed = 0;

    requiredIds.forEach((id) => {
      const el = byId(id);
      if (!el) return;
      if (el.type === 'checkbox') {
        if (el.checked) completed++;
      } else if (el.value.trim() !== '' && el.checkValidity()) {
        completed++;
      }
    });

    const pct = Math.round((completed / requiredIds.length) * 100);
    progressEl.value = pct;
    progressPercent.textContent = `${pct}%`;

    if (pct === 100) {
      progressHint.textContent = '¡Expediente listo! Puedes registrar la compra.';
      progressHint.style.color = 'var(--success)';
    } else {
      progressHint.textContent = `${completed} de ${requiredIds.length} campos obligatorios completados.`;
      progressHint.style.color = 'var(--text-muted)';
    }
  }

  Habita.summary = {
    update() {
      const { byId, formatUSD, calculateFinancials, escapeHtml } = Habita.utils;
      const form = byId('habitaForm');
      if (!form) return;

      const { precio, pct, inicial, saldo } = calculateFinancials(
        byId('precioVivienda').value,
        byId('porcentajeInicial').value
      );

      byId('outPrecio').textContent = formatUSD(precio);
      byId('outPorcentaje').textContent = `${pct}%`;
      byId('outInicialUsd').textContent = formatUSD(inicial);
      byId('outSaldoUsd').textContent = formatUSD(saldo);

      updateMeter(pct);

      const codigo = byId('codigoInmueble').value.trim().toUpperCase();
      byId('liveCodeBadge').textContent = codigo || 'SIN CÓDIGO';

      const nombre = byId('nombreCompleto').value.trim();
      byId('sumNombre').textContent = nombre || '—';

      const tipo = form.querySelector('input[name="tipoVivienda"]:checked')?.value || 'Casa';
      byId('sumTipo').textContent = tipo;

      const zona = byId('zonaUbicacion').value;
      const urb = byId('urbanizacion').value.trim();
      byId('sumUbicacion').textContent = [urb, zona].filter(Boolean).join(', ') || '—';

      const h = byId('habitaciones').value || 0;
      const b = byId('banos').value || 0;
      const e = byId('estacionamientos').value || 0;
      const m2 = byId('areaM2').value || 0;
      byId('sumDistribucion').textContent = `${h}H · ${b}B · ${e}E · ${m2}m²`;

      const hex = byId('colorAcabado').value.toUpperCase();
      byId('colorHexDisplay').textContent = hex;
      byId('sumColorSwatch').style.backgroundColor = hex;
      byId('sumColorHex').textContent = hex;

      const pago = form.querySelector('input[name="modalidadPago"]:checked')?.value || '—';
      byId('sumPago').textContent = pago;

      byId('sumPrecio').textContent = formatUSD(precio);
      byId('sumPct').textContent = `${pct}%`;
      byId('sumInicial').textContent = formatUSD(inicial);
      byId('sumSaldo').textContent = formatUSD(saldo);

      const amenidades = Array.from(form.querySelectorAll('input[name="amenidades"]:checked')).map(
        (el) => el.value
      );
      const amContainer = byId('sumAmenidades');
      if (amenidades.length === 0) {
        amContainer.innerHTML = `<span class="theme-text-muted">Ninguna seleccionada</span>`;
      } else {
        amContainer.innerHTML = amenidades
          .map((a) => `<span class="px-2 py-0.5 rounded-md border surface-input">${escapeHtml(a)}</span>`)
          .join('');
      }

      updateProgress();
    }
  };
})((window.Habita = window.Habita || {}));
