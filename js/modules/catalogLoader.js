/**
 * Buscador de catálogo por código y autocompletado de demostración.
 */
(function (Habita) {
  'use strict';

  function applyCatalogCode(code) {
    const normalized = String(code || '').trim().toUpperCase();
    const data = Habita.DEMO_CATALOG[normalized];
    if (!data) return false;

    const { byId } = Habita.utils;
    const form = byId('habitaForm');
    if (!form) return false;

    byId('codigoInmueble').value = normalized;
    const radio = form.querySelector(`input[name="tipoVivienda"][value="${data.tipo}"]`);
    if (radio) radio.checked = true;

    byId('zonaUbicacion').value = data.zona;
    byId('urbanizacion').value = data.urb;
    byId('nivelAcabado').value = data.acabado;
    byId('habitaciones').value = data.hab;
    byId('banos').value = data.banos;
    byId('estacionamientos').value = data.est;
    byId('areaM2').value = data.area;
    byId('precioVivienda').value = data.precio;
    byId('porcentajeInicial').value = data.pct;
    byId('colorAcabado').value = data.color;

    form.querySelectorAll('input[name="amenidades"]').forEach((cb) => {
      cb.checked = data.amenidades.includes(cb.value);
    });

    Habita.summary.update();
    Habita.toast.show(`Inmueble ${normalized} cargado en el formulario`, 'accent');
    return true;
  }

  function fillDemoData() {
    const { byId } = Habita.utils;
    const demo = Habita.DEMO_BUYER;

    applyCatalogCode(demo.catalogCode);
    byId('nombreCompleto').value = demo.nombreCompleto;
    byId('documentoId').value = demo.documentoId;
    byId('correo').value = demo.correo;
    byId('telefono').value = demo.telefono;
    byId('pinSeguridad').value = demo.pinSeguridad;
    byId('enlaceRef').value = demo.enlaceRef;
    byId('fechaFirma').value = demo.fechaFirma;
    byId('horaVisita').value = demo.horaVisita;
    byId('mesMudanza').value = demo.mesMudanza;

    const obsInput = byId('observaciones');
    obsInput.value = demo.observaciones;
    byId('charCounter').textContent = `${obsInput.value.length} / 300`;
    byId('aceptaTerminos').checked = true;

    Habita.summary.update();
    Habita.toast.show('Formulario completado con datos de demostración', 'success');
  }

  Habita.catalogLoader = {
    applyCode: applyCatalogCode,

    init() {
      const { byId } = Habita.utils;

      document.querySelectorAll('.quick-ref').forEach((btn) => {
        btn.addEventListener('click', () => applyCatalogCode(btn.dataset.code));
      });

      const codigoInput = byId('codigoInmueble');
      if (codigoInput) {
        codigoInput.addEventListener('change', (e) => applyCatalogCode(e.target.value));
      }

      const btnDemo = byId('btnDemoHeader');
      if (btnDemo) {
        btnDemo.addEventListener('click', fillDemoData);
      }
    }
  };
})((window.Habita = window.Habita || {}));
