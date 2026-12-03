(function () {
    'use strict';

    // Referencias del DOM
    const form = document.getElementById('habitaForm');
    const themeToggle = document.getElementById('themeToggle');
    const themeLabel = document.getElementById('themeLabel');
    const themeIcon = document.getElementById('themeIcon');

    const precioInput = document.getElementById('precioVivienda');
    const pctInput = document.getElementById('porcentajeInicial');
    const outPrecio = document.getElementById('outPrecio');
    const outPorcentaje = document.getElementById('outPorcentaje');
    const outInicialUsd = document.getElementById('outInicialUsd');
    const outSaldoUsd = document.getElementById('outSaldoUsd');
    const solidezMeter = document.getElementById('solidezMeter');
    const meterLabel = document.getElementById('meterLabel');

    const colorInput = document.getElementById('colorAcabado');
    const colorHexDisplay = document.getElementById('colorHexDisplay');
    const obsInput = document.getElementById('observaciones');
    const charCounter = document.getElementById('charCounter');

    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('recaudosFiles');
    const fileList = document.getElementById('fileList');
    let selectedFiles = [];

    const progressEl = document.getElementById('formProgress');
    const progressPercent = document.getElementById('progressPercent');
    const progressHint = document.getElementById('progressHint');

    const modal = document.getElementById('receiptModal');
    const receiptCode = document.getElementById('receiptCode');
    const receiptBody = document.getElementById('receiptBody');

    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    const toastDot = document.getElementById('toastDot');
    let toastTimer = null;

    // Catálogo de inmuebles de ejemplo para el buscador
    const DEMO_CATALOG = {
        'HAB-104': {
            tipo: 'Casa', zona: 'Valencia Norte', urb: 'El Trigal', acabado: 'Lujo / Llave en Mano',
            hab: 4, banos: 3.5, est: 3, area: 240, precio: 185000, pct: 35, color: '#8b5cf6',
            amenidades: ['Piscina', 'Vigilancia 24/7', 'Planta Eléctrica', 'Pozo de Agua']
        },
        'HAB-209': {
            tipo: 'Apartamento', zona: 'Naguanagua', urb: 'Mañongo', acabado: 'Estándar Listo',
            hab: 3, banos: 2, est: 2, area: 112, precio: 85000, pct: 25, color: '#10b981',
            amenidades: ['Vigilancia 24/7', 'Planta Eléctrica', 'Pozo de Agua']
        },
        'HAB-315': {
            tipo: 'Penthouse', zona: 'Chacao', urb: 'Altamira', acabado: 'Smart Home Integral',
            hab: 4, banos: 4, est: 4, area: 310, precio: 360000, pct: 50, color: '#3b82f6',
            amenidades: ['Piscina', 'Vigilancia 24/7', 'Planta Eléctrica', 'Domótica', 'Terraza']
        }
    };

    // Formateador de moneda USD
    const formatUSD = (val) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    // Notificación Toast (sin alert)
    function showToast(message, type = 'accent') {
        toastMsg.textContent = message;
        const colors = { accent: 'var(--accent-bright)', success: 'var(--success)', danger: 'var(--danger)' };
        toastDot.style.backgroundColor = colors[type] || colors.accent;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    // 1. Toggle Modo Oscuro / Claro
    themeToggle.addEventListener('change', () => {
        const isLight = themeToggle.checked;
        document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
        themeLabel.textContent = isLight ? 'Claro' : 'Oscuro';
        themeIcon.textContent = isLight ? '☀️' : '🌙';
    });

    // 2. Mostrar / Ocultar PIN
    document.getElementById('togglePin').addEventListener('click', () => {
        const pin = document.getElementById('pinSeguridad');
        pin.type = pin.type === 'password' ? 'text' : 'password';
    });

    // 3. Cálculo financiero en tiempo real + Meter + Resumen
    function updateFinancialsAndSummary() {
        const precio = Number(precioInput.value) || 0;
        const pct = Number(pctInput.value) || 0;
        const inicial = Math.round(precio * (pct / 100));
        const saldo = precio - inicial;

        outPrecio.textContent = formatUSD(precio);
        outPorcentaje.textContent = `${pct}%`;
        outInicialUsd.textContent = formatUSD(inicial);
        outSaldoUsd.textContent = formatUSD(saldo);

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

        // Actualizar Panel Lateral
        const codigo = document.getElementById('codigoInmueble').value.trim().toUpperCase();
        document.getElementById('liveCodeBadge').textContent = codigo || 'SIN CÓDIGO';

        const nombre = document.getElementById('nombreCompleto').value.trim();
        document.getElementById('sumNombre').textContent = nombre || '—';

        const tipo = form.querySelector('input[name="tipoVivienda"]:checked')?.value || 'Casa';
        document.getElementById('sumTipo').textContent = tipo;

        const zona = document.getElementById('zonaUbicacion').value;
        const urb = document.getElementById('urbanizacion').value.trim();
        document.getElementById('sumUbicacion').textContent = [urb, zona].filter(Boolean).join(', ') || '—';

        const h = document.getElementById('habitaciones').value || 0;
        const b = document.getElementById('banos').value || 0;
        const e = document.getElementById('estacionamientos').value || 0;
        const m2 = document.getElementById('areaM2').value || 0;
        document.getElementById('sumDistribucion').textContent = `${h}H · ${b}B · ${e}E · ${m2}m²`;

        const hex = colorInput.value.toUpperCase();
        colorHexDisplay.textContent = hex;
        document.getElementById('sumColorSwatch').style.backgroundColor = hex;
        document.getElementById('sumColorHex').textContent = hex;

        const pago = form.querySelector('input[name="modalidadPago"]:checked')?.value || '—';
        document.getElementById('sumPago').textContent = pago;

        document.getElementById('sumPrecio').textContent = formatUSD(precio);
        document.getElementById('sumPct').textContent = `${pct}%`;
        document.getElementById('sumInicial').textContent = formatUSD(inicial);
        document.getElementById('sumSaldo').textContent = formatUSD(saldo);

        // Amenidades
        const amenidades = Array.from(form.querySelectorAll('input[name="amenidades"]:checked')).map((el) => el.value);
        const amContainer = document.getElementById('sumAmenidades');
        if (amenidades.length === 0) {
            amContainer.innerHTML = `<span style="color: var(--text-muted);">Ninguna seleccionada</span>`;
        } else {
            amContainer.innerHTML = amenidades
                .map((a) => `<span class="px-2 py-0.5 rounded-md border" style="border-color: var(--border-subtle); background-color: var(--bg-input);">${a}</span>`)
                .join('');
        }

        updateProgress();
    }

    // 4. Barra de progreso dinámica (<progress>)
    function updateProgress() {
        const requiredFields = [
            'nombreCompleto', 'documentoId', 'correo', 'telefono', 'pinSeguridad',
            'zonaUbicacion', 'urbanizacion', 'fechaFirma', 'horaVisita', 'aceptaTerminos'
        ];
        let completed = 0;
        requiredFields.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            if (el.type === 'checkbox') {
                if (el.checked) completed++;
            } else if (el.value.trim() !== '' && el.checkValidity()) {
                completed++;
            }
        });

        const pct = Math.round((completed / requiredFields.length) * 100);
        progressEl.value = pct;
        progressPercent.textContent = `${pct}%`;

        if (pct === 100) {
            progressHint.textContent = '¡Expediente listo! Puedes registrar la compra.';
            progressHint.style.color = 'var(--success)';
        } else {
            progressHint.textContent = `${completed} de ${requiredFields.length} campos obligatorios completados.`;
            progressHint.style.color = 'var(--text-muted)';
        }
    }

    // 5. Contador de caracteres en Textarea
    obsInput.addEventListener('input', () => {
        charCounter.textContent = `${obsInput.value.length} / 300`;
    });

    // 6. Drag & Drop y listado de archivos
    function renderFileList() {
        if (selectedFiles.length === 0) {
            fileList.innerHTML = '';
            return;
        }
        fileList.innerHTML = selectedFiles
            .map((file, idx) => `
            <li class="flex items-center justify-between px-3 py-2 rounded-lg border" style="background-color: var(--bg-input); border-color: var(--border-subtle);">
              <span class="truncate pr-2 font-mono-num">${file.name} <span style="color: var(--text-muted);">(${(file.size / 1024).toFixed(1)} KB)</span></span>
              <button type="button" data-idx="${idx}" class="remove-file text-xs font-semibold px-2 py-0.5 rounded" style="color: var(--danger);">Quitar</button>
            </li>
          `)
            .join('');

        fileList.querySelectorAll('.remove-file').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedFiles.splice(Number(btn.dataset.idx), 1);
                renderFileList();
            });
        });
    }

    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInput.click();
        }
    });

    fileInput.addEventListener('change', (e) => {
        selectedFiles = [...selectedFiles, ...Array.from(e.target.files)];
        renderFileList();
    });

    ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            dropzone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            dropzone.classList.remove('drag-over');
        });
    });

    dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length) {
            selectedFiles = [...selectedFiles, ...Array.from(e.dataTransfer.files)];
            renderFileList();
            showToast(`${e.dataTransfer.files.length} archivo(s) adjuntado(s)`, 'success');
        }
    });

    // 7. Aplicar inmueble desde código rápido o buscador
    function applyCatalogCode(code) {
        const data = DEMO_CATALOG[code.toUpperCase()];
        if (!data) return false;
        document.getElementById('codigoInmueble').value = code.toUpperCase();
        const radio = form.querySelector(`input[name="tipoVivienda"][value="${data.tipo}"]`);
        if (radio) radio.checked = true;
        document.getElementById('zonaUbicacion').value = data.zona;
        document.getElementById('urbanizacion').value = data.urb;
        document.getElementById('nivelAcabado').value = data.acabado;
        document.getElementById('habitaciones').value = data.hab;
        document.getElementById('banos').value = data.banos;
        document.getElementById('estacionamientos').value = data.est;
        document.getElementById('areaM2').value = data.area;
        precioInput.value = data.precio;
        pctInput.value = data.pct;
        colorInput.value = data.color;
        form.querySelectorAll('input[name="amenidades"]').forEach((cb) => {
            cb.checked = data.amenidades.includes(cb.value);
        });
        updateFinancialsAndSummary();
        showToast(`Inmueble ${code.toUpperCase()} cargado en el formulario`, 'accent');
        return true;
    }

    document.querySelectorAll('.quick-ref').forEach((btn) => {
        btn.addEventListener('click', () => applyCatalogCode(btn.dataset.code));
    });

    document.getElementById('codigoInmueble').addEventListener('change', (e) => {
        applyCatalogCode(e.target.value.trim());
    });

    // 8. Botón Autocompletar Demo completo
    document.getElementById('btnDemoHeader').addEventListener('click', () => {
        applyCatalogCode('HAB-104');
        document.getElementById('nombreCompleto').value = 'Valeria Mendoza Rojas';
        document.getElementById('documentoId').value = 'V-26.482.190';
        document.getElementById('correo').value = 'valeria.mendoza@habita.ve';
        document.getElementById('telefono').value = '+58 412 555 0194';
        document.getElementById('pinSeguridad').value = '2026HAB';
        document.getElementById('enlaceRef').value = 'https://linkedin.com/in/valeriamendoza';
        document.getElementById('fechaFirma').value = '2026-12-18';
        document.getElementById('horaVisita').value = '11:00';
        document.getElementById('mesMudanza').value = '2027-01';
        obsInput.value = 'Solicito revisión previa del sistema de planta eléctrica y entrega de juego adicional de llaves.';
        charCounter.textContent = `${obsInput.value.length} / 300`;
        document.getElementById('aceptaTerminos').checked = true;
        updateFinancialsAndSummary();
        showToast('Formulario completado con datos de demostración', 'success');
    });

    // 9. Reset del formulario
    form.addEventListener('reset', () => {
        setTimeout(() => {
            selectedFiles = [];
            renderFileList();
            charCounter.textContent = '0 / 300';
            updateFinancialsAndSummary();
            showToast('Formulario restablecido', 'accent');
        }, 20);
    });

    // 10. Envío del formulario con validación + animación shake + Modal Comprobante
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Limpiar clases shake previas
        form.querySelectorAll('.shake-error').forEach((el) => el.classList.remove('shake-error'));

        const invalidFields = Array.from(form.querySelectorAll(':invalid'));
        if (invalidFields.length > 0) {
            invalidFields.forEach((field) => {
                const target = field.id === 'aceptaTerminos' ? document.getElementById('termsBox') : field;
                target.classList.add('shake-error');
                setTimeout(() => target.classList.remove('shake-error'), 500);
            });
            invalidFields[0].focus();
            showToast(`Faltan ${invalidFields.length} campo(s) obligatorio(s) por completar`, 'danger');
            return;
        }

        // Generar comprobante digital
        const expId = `EXP-HAB-${Math.floor(100000 + Math.random() * 900000)}`;
        receiptCode.textContent = expId;

        const precio = Number(precioInput.value);
        const pct = Number(pctInput.value);
        const inicial = Math.round(precio * (pct / 100));
        const saldo = precio - inicial;
        const amenidades = Array.from(form.querySelectorAll('input[name="amenidades"]:checked')).map((c) => c.value);
        const colorHex = colorInput.value.toUpperCase();

        receiptBody.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border" style="background-color: var(--bg-input); border-color: var(--border-subtle);">
            <div><span class="text-xs block" style="color: var(--text-muted);">Comprador</span><strong>${document.getElementById('nombreCompleto').value}</strong></div>
            <div><span class="text-xs block" style="color: var(--text-muted);">Documento</span><strong class="font-mono-num">${document.getElementById('documentoId').value}</strong></div>
            <div><span class="text-xs block" style="color: var(--text-muted);">Correo</span><span>${document.getElementById('correo').value}</span></div>
            <div><span class="text-xs block" style="color: var(--text-muted);">Teléfono</span><span class="font-mono-num">${document.getElementById('telefono').value}</span></div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border" style="background-color: var(--bg-input); border-color: var(--border-subtle);">
            <div><span class="text-xs block" style="color: var(--text-muted);">Vivienda</span><strong>${form.querySelector('input[name="tipoVivienda"]:checked').value} · ${document.getElementById('nivelAcabado').value}</strong></div>
            <div><span class="text-xs block" style="color: var(--text-muted);">Ubicación</span><span>${document.getElementById('urbanizacion').value}, ${document.getElementById('zonaUbicacion').value}</span></div>
            <div><span class="text-xs block" style="color: var(--text-muted);">Distribución</span><span class="font-mono-num">${document.getElementById('habitaciones').value}H · ${document.getElementById('banos').value}B · ${document.getElementById('estacionamientos').value}E · ${document.getElementById('areaM2').value}m²</span></div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded-md border" style="background-color: ${colorHex}; border-color: var(--border-hover);"></span>
              <div><span class="text-xs block" style="color: var(--text-muted);">Color Acabado</span><span class="font-mono-num">${colorHex}</span></div>
            </div>
            <div class="sm:col-span-2">
              <span class="text-xs block mb-1" style="color: var(--text-muted);">Amenidades</span>
              <div class="flex flex-wrap gap-1.5 text-xs">${amenidades.length ? amenidades.map(a => `<span class="px-2 py-0.5 rounded border" style="border-color: var(--border-subtle);">${a}</span>`).join('') : 'Ninguna'}</div>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 p-4 rounded-xl border text-center" style="background-color: var(--accent-soft); border-color: var(--accent);">
            <div><span class="text-[11px] block" style="color: var(--text-secondary);">Precio Total</span><strong class="font-mono-num text-sm sm:text-base">${formatUSD(precio)}</strong></div>
            <div><span class="text-[11px] block" style="color: var(--text-secondary);">Inicial (${pct}%)</span><strong class="font-mono-num text-sm sm:text-base" style="color: var(--success);">${formatUSD(inicial)}</strong></div>
            <div><span class="text-[11px] block" style="color: var(--text-secondary);">Saldo</span><strong class="font-mono-num text-sm sm:text-base" style="color: var(--accent-bright);">${formatUSD(saldo)}</strong></div>
          </div>

          <div class="text-xs flex flex-wrap justify-between gap-2" style="color: var(--text-secondary);">
            <span>Modalidad: <strong>${form.querySelector('input[name="modalidadPago"]:checked').value}</strong></span>
            <span>Firma: <strong class="font-mono-num">${document.getElementById('fechaFirma').value} ${document.getElementById('horaVisita').value}</strong></span>
            <span>Adjuntos: <strong>${selectedFiles.length} archivo(s)</strong></span>
          </div>
        `;

        modal.classList.add('open');
    });

    // Cerrar Modal
    const closeModal = () => modal.classList.remove('open');
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('doneReceiptBtn').addEventListener('click', closeModal);
    document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escuchar cambios en todo el formulario para actualizar en vivo
    form.addEventListener('input', updateFinancialsAndSummary);
    form.addEventListener('change', updateFinancialsAndSummary);

    // Inicialización
    updateFinancialsAndSummary();
})();