/* =========================================================
   CONTENIDO EDITABLE · Demo Carnicería (negocio ficticio)
   ========================================================= */
var CORTES = ['Arrachera marinada', 'Bistec de res', 'Costilla de cerdo', 'Chuleta ahumada', 'Pechuga de pollo', 'Carne molida de res', 'Paquete parrillero', 'Paquete familiar'];

window.DEMO = {
  slug: 'carniceria',
  nombre: 'Carnes El Mezquite',
  giro: 'Carnicería de barrio',
  logo: 'EM',
  esDemo: true,   // true muestra la etiqueta “Demo · Negocio ficticio”. Pon false en la página real de un cliente.

  // WhatsApp del negocio (sólo dígitos con código de país, ej. '525512345678').
  // VACÍO en las demos: el botón sólo muestra la vista previa y no abre conversaciones.
  whatsapp: '',

  ctaCorto: 'Aparta',
  ctaFlotante: 'Aparta tu pedido para recoger',

  tema: {
    primario: '#7a1e1e',
    contrastePrimario: '#fff8ef',
    acento: '#e0a33a',
    fondo: '#fffaf3',
    superficie: '#f3e9da',
    texto: '#2a1a14',
    suave: '#6b5649',
    borde: '#e4d4bf',
    fuenteTitulos: 'Georgia, "Times New Roman", serif',
    fuenteTexto: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    radio: '16px'
  },

  hero: {
    variante: 'overlay',
    antetitulo: 'Res · Cerdo · Pollo',
    titulo: 'Cortes frescos, listos para recoger',
    texto: 'Haz tu pedido hoy, elige el día y pasa por él ya cortado y empacado. Sin filas.',
    cta: 'Aparta tu pedido',
    ctaSecundario: { texto: 'Ver cortes', enlace: '#cortes' },
    datos: ['Recoge en tienda'],
    imagen: 'img/hero.svg',
    alt: 'Corte de res sobre tabla de madera con romero y sal'
  },

  datosRapidos: [
    { titulo: 'Recoge en tienda', texto: 'Tu pedido listo el día que elijas' },
    { titulo: 'Al gusto', texto: 'Bistec delgado, molida doble, porciones' },
    { titulo: 'Ubicación', texto: 'Calle Morelos 58, Barrio de San Juan' }
  ],

  secciones: [
    {
      id: 'cortes', menu: 'Cortes', tipo: 'tarjetas', variante: '3',
      titulo: 'Nuestros cortes',
      intro: 'Pregunta por el precio del día. Cortamos al grosor que nos pidas.',
      items: [
        { nombre: 'Arrachera marinada', imagen: 'img/arrachera.svg', alt: 'Arrachera marinada sobre tabla', descripcion: 'Marinado de la casa, lista para la parrilla.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Arrachera marinada' } },
        { nombre: 'Bistec de res', imagen: 'img/bistec.svg', alt: 'Bisteces de res apilados', descripcion: 'Delgado o grueso, como lo uses en casa.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Bistec de res' } },
        { nombre: 'Costilla de cerdo', imagen: 'img/costilla.svg', alt: 'Costillar de cerdo', descripcion: 'Para asar, en salsa o al horno.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Costilla de cerdo' } },
        { nombre: 'Chuleta ahumada', imagen: 'img/chuleta.svg', alt: 'Chuletas ahumadas de cerdo', descripcion: 'Rendidora y lista en minutos.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Chuleta ahumada' } },
        { nombre: 'Pechuga de pollo', imagen: 'img/pollo.svg', alt: 'Pechugas de pollo', descripcion: 'Entera, en filete o aplanada.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Pechuga de pollo' } },
        { nombre: 'Carne molida de res', imagen: 'img/molida.svg', alt: 'Carne molida en charola', descripcion: 'Molida al momento, sencilla o doble.', accion: { texto: 'Pedir este corte', campo: 'pedido-lista', sub: 'corte', valor: 'Carne molida de res' } }
      ]
    },
    {
      id: 'paquetes', menu: 'Paquetes', tipo: 'tarjetas', variante: 'horizontal', alterna: true,
      titulo: 'Paquetes para la semana o la carne asada',
      intro: 'Arma tu pedido más rápido con un paquete. Pregunta por el precio vigente.',
      items: [
        { nombre: 'Paquete parrillero', imagen: 'img/paquete-parrillero.svg', alt: 'Paquete con arrachera, costilla y chorizo',
          descripcion: 'Para la reunión del fin de semana.',
          etiquetas: ['1 kg arrachera marinada', '1 kg costilla de cerdo', '500 g chorizo'],
          accion: { texto: 'Pedir paquete parrillero', campo: 'pedido-lista', sub: 'corte', valor: 'Paquete parrillero' } },
        { nombre: 'Paquete familiar', imagen: 'img/paquete-familiar.svg', alt: 'Paquete con bistec, molida y pollo',
          descripcion: 'Lo básico de la semana para la familia.',
          etiquetas: ['1 kg bistec de res', '1 kg carne molida', '1 kg pechuga de pollo'],
          accion: { texto: 'Pedir paquete familiar', campo: 'pedido-lista', sub: 'corte', valor: 'Paquete familiar' } }
      ]
    },
    {
      id: 'recoger', tipo: 'aviso',
      titulo: 'Pide hoy y recoge sin esperar',
      texto: 'Elige el día y la hora aproximada. Tu pedido te espera cortado, pesado y empacado; pagas al recoger en tienda.'
    }
  ],

  formulario: {
    id: 'pedido',
    titulo: 'Aparta tu pedido para recoger',
    intro: 'Elige tus cortes, la cantidad y el día en que pasas a la tienda.',
    boton: 'Ver mensaje del pedido',
    saludo: 'Hola, {negocio}. Quiero apartar este pedido para recoger en tienda:',
    cierre: '¿Me confirman, por favor? Gracias.',
    campos: [
      { id: 'pedido-lista', tipo: 'lista', etiqueta: 'Tu pedido', requerido: true, nombreFila: 'Corte',
        agregar: 'Agregar otro corte', max: 10, filasIniciales: 1, mensajeError: 'Elige al menos un corte.',
        subcampos: [
          { id: 'corte', etiqueta: 'Corte', tipo: 'select', requerido: true, ancho: true, opciones: CORTES, placeholder: 'Elige un corte' },
          { id: 'cantidad', etiqueta: 'Cantidad', tipo: 'numero', requerido: true, min: 0.5, paso: 0.5, valor: '1' },
          { id: 'unidad', etiqueta: 'Unidad', tipo: 'select', requerido: true, unirConAnterior: true, opciones: ['kg', 'paquete(s)'], valor: 'kg', placeholder: 'Unidad' }
        ] },
      { id: 'dia', tipo: 'dias', etiqueta: 'Día de recolección', requerido: true, cantidad: 6, placeholder: 'Elige el día', mensajeError: 'Elige el día en que pasas.' },
      { id: 'hora', tipo: 'opciones', etiqueta: 'Hora aproximada', opciones: ['Mañana', 'Mediodía', 'Tarde'], valor: 'Mañana' },
      { id: 'indicaciones', tipo: 'area', etiqueta: 'Indicaciones', placeholder: 'Ej. bistec delgado, molida doble' },
      { id: 'nombre', tipo: 'texto', etiqueta: 'Nombre para el pedido', requerido: true, placeholder: 'Ej. Rosa Martínez', autocomplete: 'name', mensajeError: 'Escribe a nombre de quién va el pedido.', etiquetaMensaje: 'A nombre de' }
    ]
  },

  horario: [
    { dias: 'Lunes a sábado', horas: '7:30 – 19:00', d: [1, 2, 3, 4, 5, 6] },
    { dias: 'Domingo', horas: '8:00 – 14:00', d: [0] }
  ],
  diasCerrados: [],
  notaHorario: 'Pedidos para recoger: hasta una hora antes del cierre.',

  ubicacion: {
    direccion: 'Calle Morelos 58, Barrio de San Juan (dirección de ejemplo)',
    referencia: 'Esquina con Aldama, junto a la tortillería. Hay lugar para estacionarse enfrente.',
    mapa: 'img/mapa.svg',
    mapsUrl: ''   // Enlace de Google Maps del negocio real. Vacío en la demo.
  }
};
