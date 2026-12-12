/* =========================================================
   CONTENIDO EDITABLE · Demo Minisplits (negocio ficticio)
   ========================================================= */
var ZONAS = ['Centro', 'Las Palmas', 'Valle Verde', 'Los Pinos', 'San Rafael', 'Parque Industrial'];

window.DEMO = {
  slug: 'minisplits',
  nombre: 'FríoClaro Minisplits',
  giro: 'Instalación y servicio de aire acondicionado',
  logo: 'FC',
  esDemo: true,   // true muestra la etiqueta “Demo · Negocio ficticio”. Pon false en la página real de un cliente.

  // WhatsApp del negocio (sólo dígitos con código de país, ej. '525512345678').
  // VACÍO en las demos: el botón sólo muestra la vista previa y no abre conversaciones.
  whatsapp: '',

  ctaCorto: 'Agendar',
  ctaFlotante: 'Agenda tu servicio',

  tema: {
    primario: '#0b6fb8',
    contrastePrimario: '#ffffff',
    acento: '#18b6c9',
    fondo: '#ffffff',
    superficie: '#eef6fc',
    texto: '#0d2236',
    suave: '#4a6075',
    borde: '#d3e3f0',
    fuenteTitulos: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
    fuenteTexto: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
    radio: '18px'
  },

  hero: {
    variante: 'tarjeta',
    antetitulo: 'Servicio a domicilio',
    titulo: 'Tu minisplit funcionando antes de que llegue el calor',
    texto: 'Instalación, mantenimiento y reparación de minisplits. Dinos tu zona y el tipo de servicio, y te confirmamos día y costo de la visita.',
    cta: 'Agenda tu servicio',
    ctaSecundario: { texto: 'Ver servicios', enlace: '#servicios' },
    datos: ['Técnico a domicilio'],
    imagen: 'img/hero.svg',
    alt: 'Minisplit instalado en una pared con flujo de aire fresco'
  },

  datosRapidos: [
    { titulo: 'Instalación', texto: 'Equipos nuevos o reubicación' },
    { titulo: 'Mantenimiento', texto: 'Limpieza para que enfríe mejor' },
    { titulo: 'Reparación', texto: 'No enfría, gotea o hace ruido' }
  ],

  secciones: [
    {
      id: 'servicios', menu: 'Servicios', tipo: 'tarjetas', variante: 'horizontal',
      titulo: 'Elige el servicio que necesitas',
      intro: 'Cada servicio se cotiza según tu equipo y el lugar. Te damos el costo antes de la visita.',
      items: [
        { nombre: 'Instalación', imagen: 'img/instalacion.svg', alt: 'Técnico instalando un minisplit con taladro',
          descripcion: 'Colocamos tu equipo nuevo o lo cambiamos de lugar.',
          etiquetas: ['Revisión del lugar', 'Soporte y base', 'Conexión y prueba'],
          nota: 'El material adicional se cotiza según la instalación.',
          accion: { texto: 'Solicitar instalación', campo: 'servicio', valor: 'Instalación' } },
        { nombre: 'Mantenimiento', imagen: 'img/mantenimiento.svg', alt: 'Filtro de minisplit y atomizador de limpieza',
          descripcion: 'Limpieza preventiva para que tu equipo enfríe y dure más.',
          etiquetas: ['Lavado de filtros', 'Limpieza de serpentines', 'Revisión de drenaje'],
          accion: { texto: 'Solicitar mantenimiento', campo: 'servicio', valor: 'Mantenimiento' } },
        { nombre: 'Reparación', imagen: 'img/reparacion.svg', alt: 'Manómetro y llave junto a un minisplit',
          descripcion: 'Diagnóstico y reparación cuando algo no anda bien.',
          etiquetas: ['No enfría', 'Gotea', 'Hace ruido', 'No enciende'],
          accion: { texto: 'Solicitar reparación', campo: 'servicio', valor: 'Reparación' } }
      ]
    },
    {
      id: 'zonas', menu: 'Zonas', tipo: 'chips', alterna: true,
      titulo: 'Zonas que atendemos',
      intro: '¿No ves tu colonia? Elige “Otra zona” en el formulario y te decimos si llegamos.',
      items: ZONAS
    },
    {
      id: 'capacidad', tipo: 'aviso',
      titulo: '¿No sabes la capacidad de tu equipo?',
      texto: 'Busca la etiqueta a un costado de la unidad: dice BTU o toneladas. Si no la encuentras, elige “No la sé” y la revisamos en la visita.'
    },
    {
      id: 'proceso', tipo: 'pasos',
      titulo: 'Cómo agendamos',
      items: [
        { titulo: 'Mandas tu solicitud', texto: 'Zona, tipo de servicio y, si la conoces, la capacidad del equipo.' },
        { titulo: 'Confirmamos', texto: 'Te respondemos con el día disponible y el costo de la visita.' },
        { titulo: 'Vamos a tu domicilio', texto: 'El técnico llega en el horario acordado.' }
      ]
    }
  ],

  formulario: {
    id: 'pedido',
    titulo: 'Agenda tu servicio',
    intro: 'Llena lo que sepas. Lo demás lo vemos por WhatsApp.',
    boton: 'Ver mensaje de solicitud',
    saludo: 'Hola, {negocio}. Quiero solicitar un servicio:',
    cierre: '¿Qué día tienen disponible y cuál sería el costo? Gracias.',
    campos: [
      { id: 'servicio', tipo: 'opciones', etiqueta: 'Tipo de servicio', requerido: true, opciones: ['Instalación', 'Mantenimiento', 'Reparación'], mensajeError: 'Elige el tipo de servicio.', etiquetaMensaje: 'Servicio' },
      { id: 'zona', tipo: 'select', etiqueta: 'Zona o colonia', requerido: true, opciones: ZONAS.concat(['Otra zona']), placeholder: 'Elige tu zona', mensajeError: 'Elige tu zona.', etiquetaMensaje: 'Zona' },
      { id: 'capacidad', tipo: 'select', etiqueta: 'Capacidad del equipo', placeholder: 'No la sé',
        ayuda: 'Si no la conoces, déjalo así.',
        opciones: ['1 tonelada (12,000 BTU)', '1.5 toneladas (18,000 BTU)', '2 toneladas (24,000 BTU)', '3 toneladas (36,000 BTU)'],
        siVacio: 'No la sé', etiquetaMensaje: 'Capacidad' },
      { id: 'equipos', tipo: 'numero', etiqueta: 'Número de equipos', valor: '1', min: 1, sufijo: 'equipo(s)', etiquetaMensaje: 'Equipos' },
      { id: 'detalle', tipo: 'area', etiqueta: '¿Qué le pasa al equipo?', placeholder: 'Sólo si es reparación. Ej. enciende pero no enfría', etiquetaMensaje: 'Detalle' },
      { id: 'dia', tipo: 'dias', etiqueta: 'Día preferido', cantidad: 6, placeholder: 'Cualquier día', etiquetaMensaje: 'Día preferido' },
      { id: 'nombre', tipo: 'texto', etiqueta: 'Tu nombre', placeholder: 'Ej. Carlos Ruiz', autocomplete: 'name', etiquetaMensaje: 'Nombre' }
    ]
  },

  horario: [
    { dias: 'Lunes a viernes', horas: '9:00 – 18:00', d: [1, 2, 3, 4, 5] },
    { dias: 'Sábado', horas: '9:00 – 14:00', d: [6] },
    { dias: 'Domingo', horas: 'Cerrado', d: [0] }
  ],
  diasCerrados: [0],
  tituloHorario: 'Horario de atención',
  notaHorario: 'Las visitas se agendan dentro del horario de atención.',

  ubicacion: {
    direccion: 'Blvd. de las Torres 1020, Local 3, Col. Las Palmas (dirección de ejemplo)',
    referencia: 'Oficina y bodega. El servicio es a domicilio.',
    mapa: 'img/mapa.svg',
    mapsUrl: ''   // Enlace de Google Maps del negocio real. Vacío en la demo.
  }
};
