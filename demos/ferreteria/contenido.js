/* =========================================================
   CONTENIDO EDITABLE · Demo Ferretería (negocio ficticio)
   Cambia aquí nombre, colores, horario, categorías y el
   formulario. No necesitas tocar el HTML ni el motor.
   ========================================================= */
window.DEMO = {
  slug: 'ferreteria',
  nombre: 'Ferretería La Escuadra',
  giro: 'Ferretería y materiales',
  logo: 'LE',
  esDemo: true,   // true muestra la etiqueta “Demo · Negocio ficticio”. Pon false en la página real de un cliente.

  // WhatsApp del negocio (sólo dígitos con código de país, ej. '525512345678').
  // VACÍO en las demos: el botón sólo muestra la vista previa y no abre conversaciones.
  whatsapp: '',

  ctaCorto: 'Cotizar',
  ctaFlotante: 'Cotiza tu lista de materiales',

  tema: {
    primario: '#f2b705',
    contrastePrimario: '#1d1d1b',
    acento: '#e86a10',
    fondo: '#ffffff',
    superficie: '#f6f4ee',
    texto: '#1d1d1b',
    suave: '#585650',
    borde: '#e2ddd0',
    fuenteTitulos: '"Arial Black", "Helvetica Neue", Arial, sans-serif',
    fuenteTexto: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    radio: '6px'
  },

  hero: {
    variante: 'split',              // split | overlay | tarjeta | banda
    antetitulo: 'Tubería · Herramienta · Material eléctrico',
    titulo: 'Todo para tu obra, a la vuelta de la esquina',
    texto: 'Mándanos tu lista y te confirmamos existencia y precio por WhatsApp. Pasas por tu material sin vueltas.',
    cta: 'Cotiza tu lista de materiales',
    ctaSecundario: { texto: 'Ver categorías', enlace: '#categorias' },
    datos: ['Recoge en mostrador', 'Pregunta por entrega en tu colonia'],
    imagen: 'img/hero.svg',
    alt: 'Tablero de ferretería con martillo, llave, tubería y cable'
  },

  datosRapidos: [
    { titulo: 'Mostrador', texto: 'Te ayudamos a encontrar la medida correcta' },
    { titulo: 'Cotización', texto: 'Mándanos tu lista por WhatsApp' },
    { titulo: 'Ubicación', texto: 'Av. Hidalgo 214, Col. Centro' }
  ],

  secciones: [
    {
      id: 'categorias', menu: 'Categorías', tipo: 'tarjetas', variante: '4',
      titulo: 'Lo que encuentras en mostrador',
      intro: 'Surtimos lo más pedido para plomería, electricidad y reparaciones de casa.',
      items: [
        { nombre: 'Tubería y conexiones', imagen: 'img/tuberia.svg', alt: 'Tubos de PVC y cobre con codo',
          descripcion: 'Para agua, drenaje e instalaciones de gas.',
          etiquetas: ['PVC hidráulico', 'CPVC', 'Cobre', 'Codos y tees', 'Llaves de paso'],
          accion: { texto: 'Agregar tubería a mi lista', campo: 'lista', sub: 'material', valor: 'Tubo PVC hidráulico' } },
        { nombre: 'Herramienta', imagen: 'img/herramienta.svg', alt: 'Martillo, llave y desarmador',
          descripcion: 'Manual y eléctrica para el trabajo diario.',
          etiquetas: ['Martillos', 'Pinzas', 'Taladros', 'Flexómetros', 'Llaves'],
          accion: { texto: 'Agregar herramienta a mi lista', campo: 'lista', sub: 'material', valor: 'Martillo de uña' } },
        { nombre: 'Material eléctrico', imagen: 'img/electrico.svg', alt: 'Rollo de cable y contacto eléctrico',
          descripcion: 'Cable, contactos y lo necesario para tu instalación.',
          etiquetas: ['Cable THW', 'Contactos', 'Apagadores', 'Centros de carga', 'Focos LED'],
          accion: { texto: 'Agregar eléctrico a mi lista', campo: 'lista', sub: 'material', valor: 'Cable THW' } },
        { nombre: 'Tornillería y fijación', imagen: 'img/tornilleria.svg', alt: 'Tornillos, tuercas y taquetes',
          descripcion: 'Por pieza o por caja, en varias medidas.',
          etiquetas: ['Pijas', 'Taquetes', 'Anclas', 'Clavos', 'Tuercas'],
          accion: { texto: 'Agregar tornillería a mi lista', campo: 'lista', sub: 'material', valor: 'Pija para tablaroca' } }
      ]
    },
    {
      id: 'medida', tipo: 'aviso',
      titulo: '¿No sabes la medida?',
      texto: 'Anota lo que necesitas como lo conoces y, si puedes, manda foto de la pieza por WhatsApp. En mostrador te ayudamos a encontrar la correcta.'
    },
    {
      id: 'como', menu: 'Cómo cotizar', tipo: 'pasos', alterna: true,
      titulo: 'Así de fácil cotizas',
      items: [
        { titulo: 'Anota tu lista', texto: 'Material, medida y cantidad. Puedes agregar todos los renglones que ocupes.' },
        { titulo: 'Te confirmamos', texto: 'Revisamos existencia y te respondemos con el precio por WhatsApp.' },
        { titulo: 'Pasas por tu material', texto: 'Lo tenemos listo en mostrador. Pregunta si hay entrega en tu colonia.' }
      ]
    }
  ],

  formulario: {
    id: 'pedido',
    titulo: 'Cotiza tu lista de materiales',
    intro: 'Escribe cada material en su renglón. Abajo verás cómo quedaría tu mensaje.',
    boton: 'Ver mensaje de cotización',
    saludo: 'Hola, {negocio}. Quiero cotizar esta lista de materiales:',
    cierre: '¿Me pueden confirmar existencia y precio? Gracias.',
    campos: [
      { id: 'lista', tipo: 'lista', etiqueta: 'Tu lista', requerido: true, nombreFila: 'Material',
        agregar: 'Agregar otro material', max: 20, filasIniciales: 2,
        mensajeError: 'Anota al menos un material.',
        subcampos: [
          { id: 'material', etiqueta: 'Material', tipo: 'texto', requerido: true, ancho: true, placeholder: 'Ej. Tubo PVC hidráulico' },
          { id: 'medida', etiqueta: 'Medida', tipo: 'texto', placeholder: 'Ej. 1/2"' },
          { id: 'cantidad', etiqueta: 'Cantidad', tipo: 'numero', requerido: true, placeholder: 'Ej. 6', min: 1, formato: '{v} pza(s)' }
        ] },
      { id: 'entrega', tipo: 'opciones', etiqueta: '¿Cómo lo quieres?', etiquetaMensaje: 'Entrega',
        opciones: ['Paso a recogerlo', 'Pregunto por entrega a domicilio'], valor: 'Paso a recogerlo' },
      { id: 'nombre', tipo: 'texto', etiqueta: 'Tu nombre', placeholder: 'Ej. Juan Pérez', autocomplete: 'name', etiquetaMensaje: 'Nombre' }
    ]
  },

  horario: [
    { dias: 'Lunes a viernes', horas: '8:00 – 19:00', d: [1, 2, 3, 4, 5] },
    { dias: 'Sábado', horas: '8:00 – 15:00', d: [6] },
    { dias: 'Domingo', horas: 'Cerrado', d: [0] }
  ],
  diasCerrados: [0],
  notaHorario: 'Días festivos: consulta por WhatsApp.',

  ubicacion: {
    direccion: 'Av. Hidalgo 214, Col. Centro (dirección de ejemplo)',
    referencia: 'A media cuadra del mercado municipal, frente a la parada del camión.',
    mapa: 'img/mapa.svg',
    mapsUrl: ''   // Enlace de Google Maps del negocio real. Vacío en la demo.
  }
};
