/* =========================================================
   CONTENIDO EDITABLE · Demo Refaccionaria (negocio ficticio)
   ========================================================= */
var ANIOS = (function () { var a = [], fin = new Date().getFullYear() + 1; for (var y = fin; y >= 1990; y--) a.push(String(y)); return a; })();

window.DEMO = {
  slug: 'refaccionaria',
  nombre: 'Refaccionaria Torque',
  giro: 'Refacciones para auto y camioneta',
  logo: 'RT',
  esDemo: true,   // true muestra la etiqueta “Demo · Negocio ficticio”. Pon false en la página real de un cliente.

  // WhatsApp del negocio (sólo dígitos con código de país, ej. '525512345678').
  // VACÍO en las demos: el botón sólo muestra la vista previa y no abre conversaciones.
  whatsapp: '',

  ctaCorto: 'Consultar',
  ctaFlotante: 'Consulta tu pieza',

  tema: {
    primario: '#e03a2f',
    contrastePrimario: '#ffffff',
    acento: '#f5a524',
    fondo: '#16191d',
    superficie: '#21262c',
    texto: '#f1f3f5',
    suave: '#aab3bd',
    borde: '#343b44',
    fuenteTitulos: '"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif',
    fuenteTexto: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    radio: '4px'
  },

  hero: {
    variante: 'banda',
    antetitulo: 'Frenos · Suspensión · Afinación · Eléctrico',
    titulo: 'La pieza correcta para tu vehículo',
    texto: 'Dinos qué pieza buscas con marca, modelo y año, y te confirmamos si la tenemos y el precio por WhatsApp.',
    cta: 'Consulta tu pieza',
    ctaSecundario: { texto: 'Ver categorías', enlace: '#categorias' },
    datos: ['Nacional e importación'],
    imagen: 'img/hero.svg',
    alt: 'Silueta de auto con disco de freno y bujía'
  },

  datosRapidos: [
    { titulo: 'Consulta', texto: 'Por pieza, marca, modelo y año' },
    { titulo: 'Mostrador', texto: 'Trae la pieza usada para compararla' },
    { titulo: 'Ubicación', texto: 'Carretera Nacional km 4.5' }
  ],

  secciones: [
    {
      id: 'categorias', menu: 'Categorías', tipo: 'tarjetas', variante: 'compactas',
      titulo: 'Categorías de refacciones',
      intro: 'Lo más buscado para mantenimiento y reparación.',
      items: [
        { nombre: 'Frenos', imagen: 'img/frenos.svg', alt: 'Disco y caliper de freno', descripcion: 'Balatas, discos, tambores.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Balatas delanteras' } },
        { nombre: 'Suspensión', imagen: 'img/suspension.svg', alt: 'Amortiguador con resorte', descripcion: 'Amortiguadores, rótulas, bujes.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Amortiguadores delanteros' } },
        { nombre: 'Afinación', imagen: 'img/afinacion.svg', alt: 'Bujía', descripcion: 'Bujías, cables, bobinas.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Juego de bujías' } },
        { nombre: 'Filtros', imagen: 'img/filtros.svg', alt: 'Filtro de aceite', descripcion: 'Aceite, aire, gasolina, cabina.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Filtro de aceite' } },
        { nombre: 'Eléctrico', imagen: 'img/electrico.svg', alt: 'Batería de auto', descripcion: 'Baterías, focos, alternadores.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Batería' } },
        { nombre: 'Enfriamiento', imagen: 'img/enfriamiento.svg', alt: 'Radiador con ventilador', descripcion: 'Radiadores, bombas, termostatos.', accion: { texto: 'Consultar', campo: 'pieza', valor: 'Bomba de agua' } }
      ]
    },
    {
      id: 'marcas', menu: 'Marcas', tipo: 'chips', alterna: true,
      titulo: 'Marcas de vehículo que más consultan',
      intro: 'Si tu marca no aparece, pregúntanos de todos modos.',
      items: ['Nissan', 'Chevrolet', 'Volkswagen', 'Ford', 'Toyota', 'Honda', 'Kia', 'Dodge']
    },
    {
      id: 'vin', tipo: 'aviso',
      titulo: 'Tip: ten a la mano tu número de serie (VIN)',
      texto: 'Viene en la tarjeta de circulación. Con él ubicamos la pieza exacta para tu versión y motor.'
    }
  ],

  formulario: {
    id: 'pedido',
    titulo: 'Consulta tu pieza',
    intro: 'Entre más datos nos des, más rápido te confirmamos.',
    boton: 'Ver mensaje de consulta',
    saludo: 'Hola, {negocio}. Busco esta refacción:',
    cierre: '¿La tienen y cuál es el precio? Gracias.',
    campos: [
      { id: 'pieza', tipo: 'texto', etiqueta: 'Pieza que buscas', requerido: true, placeholder: 'Ej. Balatas delanteras', mensajeError: 'Escribe qué pieza buscas.', etiquetaMensaje: 'Pieza' },
      { id: 'marca', tipo: 'select', etiqueta: 'Marca del vehículo', requerido: true, placeholder: 'Elige la marca', mensajeError: 'Elige la marca.', etiquetaMensaje: 'Marca',
        opciones: ['Chevrolet', 'Dodge', 'Ford', 'Honda', 'Hyundai', 'Kia', 'Mazda', 'Mitsubishi', 'Nissan', 'Renault', 'Seat', 'Suzuki', 'Toyota', 'Volkswagen', 'Otra'] },
      { id: 'modelo', tipo: 'texto', etiqueta: 'Modelo', requerido: true, placeholder: 'Ej. Tsuru, Aveo, Jetta', mensajeError: 'Escribe el modelo.' },
      { id: 'anio', tipo: 'select', etiqueta: 'Año', requerido: true, placeholder: 'Elige el año', opciones: ANIOS, mensajeError: 'Elige el año.', etiquetaMensaje: 'Año' },
      { id: 'motor', tipo: 'texto', etiqueta: 'Motor o versión', placeholder: 'Ej. 1.6 L, 4 cilindros, automático', etiquetaMensaje: 'Motor/versión' },
      { id: 'nombre', tipo: 'texto', etiqueta: 'Tu nombre', placeholder: 'Ej. Martín López', autocomplete: 'name', etiquetaMensaje: 'Nombre' }
    ]
  },

  horario: [
    { dias: 'Lunes a viernes', horas: '8:30 – 19:30', d: [1, 2, 3, 4, 5] },
    { dias: 'Sábado', horas: '8:30 – 16:00', d: [6] },
    { dias: 'Domingo', horas: '9:00 – 13:00', d: [0] }
  ],
  diasCerrados: [],

  ubicacion: {
    direccion: 'Carretera Nacional km 4.5, Col. El Mirador (dirección de ejemplo)',
    referencia: 'Junto a la gasolinera, a mano derecha saliendo de la ciudad.',
    mapa: 'img/mapa.svg',
    mapsUrl: ''   // Enlace de Google Maps del negocio real. Vacío en la demo.
  }
};
