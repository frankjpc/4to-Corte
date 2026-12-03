/**
 * Catálogo de inmuebles de ejemplo y datos de demostración para HABITA.
 */
(function (Habita) {
  'use strict';

  Habita.DEMO_CATALOG = {
    'HAB-104': {
      tipo: 'Casa',
      zona: 'Valencia Norte',
      urb: 'El Trigal',
      acabado: 'Lujo / Llave en Mano',
      hab: 4,
      banos: 3.5,
      est: 3,
      area: 240,
      precio: 185000,
      pct: 35,
      color: '#8b5cf6',
      amenidades: ['Piscina', 'Vigilancia 24/7', 'Planta Eléctrica', 'Pozo de Agua']
    },
    'HAB-209': {
      tipo: 'Apartamento',
      zona: 'Naguanagua',
      urb: 'Mañongo',
      acabado: 'Estándar Listo',
      hab: 3,
      banos: 2,
      est: 2,
      area: 112,
      precio: 85000,
      pct: 25,
      color: '#10b981',
      amenidades: ['Vigilancia 24/7', 'Planta Eléctrica', 'Pozo de Agua']
    },
    'HAB-315': {
      tipo: 'Penthouse',
      zona: 'Chacao',
      urb: 'Altamira',
      acabado: 'Smart Home Integral',
      hab: 4,
      banos: 4,
      est: 4,
      area: 310,
      precio: 360000,
      pct: 50,
      color: '#3b82f6',
      amenidades: ['Piscina', 'Vigilancia 24/7', 'Planta Eléctrica', 'Domótica', 'Terraza']
    }
  };

  Habita.DEMO_BUYER = {
    catalogCode: 'HAB-104',
    nombreCompleto: 'Valeria Mendoza Rojas',
    documentoId: 'V-26.482.190',
    correo: 'valeria.mendoza@habita.ve',
    telefono: '+58 412 555 0194',
    pinSeguridad: '2026HAB',
    enlaceRef: 'https://linkedin.com/in/valeriamendoza',
    fechaFirma: '2026-12-18',
    horaVisita: '11:00',
    mesMudanza: '2027-01',
    observaciones:
      'Solicito revisión previa del sistema de planta eléctrica y entrega de juego adicional de llaves.'
  };

  Habita.REQUIRED_FIELD_IDS = [
    'nombreCompleto',
    'documentoId',
    'correo',
    'telefono',
    'pinSeguridad',
    'zonaUbicacion',
    'urbanizacion',
    'fechaFirma',
    'horaVisita',
    'aceptaTerminos'
  ];
})((window.Habita = window.Habita || {}));
