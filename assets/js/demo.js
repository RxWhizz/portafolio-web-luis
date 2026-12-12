/* =========================================================
   Motor compartido de las demos.
   Lee window.DEMO (definido en contenido.js de cada demo)
   y arma la página completa. No envía nada a ningún lado:
   el botón comercial sólo muestra una vista previa del
   mensaje que se prepararía para WhatsApp.
   ========================================================= */
(function () {
  'use strict';

  var D = window.DEMO;
  var app = document.getElementById('app');
  if (!D || !app) {
    if (app) app.innerHTML = '<p style="padding:24px">No se encontró el archivo contenido.js de esta demo.</p>';
    return;
  }

  var F = D.formulario || { campos: [] };
  var hoy = new Date();

  /* ---------- utilidades ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function iniciales(nombre) {
    return nombre.split(/\s+/).filter(function (p) { return p.length > 2; }).slice(0, 2)
      .map(function (p) { return p[0]; }).join('').toUpperCase();
  }
  var iconoWhatsApp = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';

  /* ---------- tema ---------- */
  function aplicarTema() {
    var t = D.tema || {};
    var mapa = {
      primario: '--c-primario', contrastePrimario: '--c-primario-contraste', acento: '--c-acento',
      fondo: '--c-fondo', superficie: '--c-superficie', texto: '--c-texto', suave: '--c-suave',
      borde: '--c-borde', fuenteTitulos: '--f-titulos', fuenteTexto: '--f-texto', radio: '--radio'
    };
    Object.keys(mapa).forEach(function (k) {
      if (t[k]) document.documentElement.style.setProperty(mapa[k], t[k]);
    });
    document.body.classList.add('demo', 'demo--' + (D.slug || 'negocio'));
    document.title = D.nombre + ' · ' + (D.giro || '') + ' (Demo)';
    var meta = document.createElement('meta');
    meta.name = 'theme-color'; meta.content = t.primario || '#111317';
    document.head.appendChild(meta);
    var desc = document.createElement('meta');
    desc.name = 'description'; desc.content = 'Demo de página para negocio local: ' + D.nombre + '. Negocio ficticio.';
    document.head.appendChild(desc);
  }

  /* ---------- horario ---------- */
  function filaDeHoy() {
    var d = hoy.getDay();
    return (D.horario || []).find(function (h) { return (h.d || []).indexOf(d) !== -1; });
  }
  function textoHoy() {
    var f = filaDeHoy();
    if (!f || !f.horas || /cerrado/i.test(f.horas)) return 'Hoy cerrado';
    return 'Hoy: ' + f.horas;
  }
  function proximosDias(n, cerrados) {
    var fmt = new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    var lista = [], fecha = new Date(hoy), i = 0;
    while (lista.length < n && i < 21) {
      if ((cerrados || []).indexOf(fecha.getDay()) === -1) {
        var txt = fmt.format(fecha);
        txt = txt.charAt(0).toUpperCase() + txt.slice(1);
        if (i === 0) txt = 'Hoy, ' + txt.toLowerCase();
        else if (i === 1) txt = 'Mañana, ' + txt.toLowerCase();
        lista.push(txt);
      }
      fecha.setDate(fecha.getDate() + 1); i++;
    }
    return lista;
  }

  /* ---------- bloques de la página ---------- */
  function barraDemo() {
    if (D.esDemo === false) return '';
    return '<div class="demo-barra" role="note">' +
      '<span class="demo-etiqueta">Demo · Negocio ficticio</span>' +
      '<a href="' + esc(D.volver || '../../index.html') + '">← Ver todas las demos</a></div>';
  }

  function encabezado() {
    var enlaces = (D.secciones || []).filter(function (s) { return s.menu; })
      .map(function (s) { return '<li><a href="#' + esc(s.id) + '">' + esc(s.menu) + '</a></li>'; }).join('');
    enlaces += '<li><a href="#horario">Horario y ubicación</a></li>';
    return '<header class="encabezado"><div class="contenedor encabezado__fila">' +
      '<a class="marca" href="#inicio"><span class="marca__logo" aria-hidden="true">' + esc(D.logo || iniciales(D.nombre)) + '</span>' +
      '<span class="marca__nombre">' + esc(D.nombre) + '<span class="marca__giro">' + esc(D.giro) + '</span></span></a>' +
      '<nav aria-label="Secciones"><ul class="menu">' + enlaces + '</ul></nav>' +
      '<a class="boton boton--primario boton--chico" href="#' + esc(F.id || 'pedido') + '">' + esc(D.ctaCorto || 'Cotizar') + '</a>' +
      '</div></header>';
  }

  function hero() {
    var h = D.hero || {};
    var datos = (h.datos || []).slice();
    if (h.mostrarHoy !== false) datos.unshift(textoHoy());
    return '<section class="hero hero--' + esc(h.variante || 'split') + '" id="inicio" aria-labelledby="titulo-principal">' +
      '<div class="contenedor hero__grid"><div class="hero__texto">' +
      (h.antetitulo ? '<p class="hero__antetitulo">' + esc(h.antetitulo) + '</p>' : '') +
      '<h1 id="titulo-principal">' + esc(h.titulo) + '</h1>' +
      (h.texto ? '<p class="hero__bajada">' + esc(h.texto) + '</p>' : '') +
      '<div class="hero__acciones"><a class="boton boton--primario" href="#' + esc(F.id || 'pedido') + '">' + iconoWhatsApp + esc(h.cta) + '</a>' +
      (h.ctaSecundario ? '<a class="boton boton--secundario" href="' + esc(h.ctaSecundario.enlace) + '">' + esc(h.ctaSecundario.texto) + '</a>' : '') +
      '</div>' +
      (datos.length ? '<ul class="hero__datos">' + datos.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      (h.imagen ? '<figure class="hero__imagen"><img src="' + esc(h.imagen) + '" alt="' + esc(h.alt) + '" width="640" height="480" fetchpriority="high"></figure>' : '') +
      '</div></section>';
  }

  function datosRapidos() {
    var items = D.datosRapidos || [];
    if (!items.length) return '';
    return '<div class="datos-rapidos"><div class="contenedor"><ul>' + items.map(function (d) {
      return '<li><strong>' + esc(d.titulo) + '</strong><span>' + esc(d.texto) + '</span></li>';
    }).join('') + '</ul></div></div>';
  }

  function tarjeta(it, s) {
    var accion = '';
    if (it.accion) {
      accion = '<div class="tarjeta__accion"><button type="button" class="boton boton--secundario boton--chico boton--bloque" ' +
        'data-elegir-campo="' + esc(it.accion.campo) + '" data-elegir-valor="' + esc(it.accion.valor) + '"' +
        (it.accion.sub ? ' data-elegir-sub="' + esc(it.accion.sub) + '"' : '') + '>' + esc(it.accion.texto) + '</button></div>';
    }
    return '<li class="tarjeta">' +
      (it.imagen ? '<div class="tarjeta__imagen"><img src="' + esc(it.imagen) + '" alt="' + esc(it.alt || '') + '" width="400" height="300" loading="lazy"></div>' : '') +
      '<div class="tarjeta__cuerpo"><h3>' + esc(it.nombre) + '</h3>' +
      (it.descripcion ? '<p>' + esc(it.descripcion) + '</p>' : '') +
      (it.etiquetas && it.etiquetas.length ? '<ul class="etiquetas" aria-label="Incluye">' + it.etiquetas.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' : '') +
      (it.nota ? '<p class="tarjeta__nota">' + esc(it.nota) + '</p>' : '') +
      accion + '</div></li>';
  }

  function seccion(s, i) {
    var cuerpo = '';
    if (s.tipo === 'tarjetas') {
      cuerpo = '<ul class="tarjetas ' + (s.variante ? s.variante.split(' ').map(function (v) { return 'tarjetas--' + esc(v); }).join(' ') : '') + '">' +
        (s.items || []).map(function (it) { return tarjeta(it, s); }).join('') + '</ul>';
    } else if (s.tipo === 'pasos') {
      cuerpo = '<ol class="pasos">' + (s.items || []).map(function (p) {
        return '<li><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p></li>';
      }).join('') + '</ol>';
    } else if (s.tipo === 'chips') {
      cuerpo = '<ul class="chips">' + (s.items || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
    } else if (s.tipo === 'aviso') {
      return '<section class="seccion seccion--aviso" id="' + esc(s.id) + '" aria-labelledby="t-' + esc(s.id) + '"><div class="contenedor"><div class="aviso">' +
        '<h2 id="t-' + esc(s.id) + '">' + esc(s.titulo) + '</h2><p>' + esc(s.texto) + '</p></div></div></section>';
    }
    return '<section class="seccion' + (s.alterna ? ' seccion--alterna' : '') + '" id="' + esc(s.id) + '" aria-labelledby="t-' + esc(s.id) + '">' +
      '<div class="contenedor"><div class="seccion__cabeza"><h2 id="t-' + esc(s.id) + '">' + esc(s.titulo) + '</h2>' +
      (s.intro ? '<p>' + esc(s.intro) + '</p>' : '') + '</div>' + cuerpo + '</div></section>';
  }

  /* ---------- formulario ---------- */
  function etiquetaDe(c) {
    return esc(c.etiqueta) + (c.requerido ? '' : ' <span class="opcional">(opcional)</span>');
  }
  function opcionesSelect(c, valorInicial) {
    var ops = c.tipo === 'dias' ? proximosDias(c.cantidad || 6, D.diasCerrados) : (c.opciones || []);
    return '<option value="">' + esc(c.placeholder || 'Elige una opción') + '</option>' +
      ops.map(function (o) { return '<option' + (o === valorInicial ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
  }
  function control(c, id, extra) {
    var atrs = ' id="' + id + '" name="' + id + '"' + (extra || '') + (c.requerido ? ' aria-required="true"' : '');
    if (c.tipo === 'select' || c.tipo === 'dias') return '<select' + atrs + '>' + opcionesSelect(c, c.valor) + '</select>';
    if (c.tipo === 'area') return '<textarea' + atrs + ' rows="3" placeholder="' + esc(c.placeholder || '') + '"></textarea>';
    var num = c.tipo === 'numero';
    var input = '<input type="' + (num ? 'number' : 'text') + '"' + atrs +
      (num ? ' inputmode="decimal" min="' + (c.min != null ? c.min : 0) + '" step="' + (c.paso || 1) + '"' : '') +
      (c.valor != null ? ' value="' + esc(c.valor) + '"' : '') +
      ' placeholder="' + esc(c.placeholder || '') + '" autocomplete="' + esc(c.autocomplete || 'off') + '">';
    return c.sufijo ? '<div class="con-sufijo">' + input + '<span aria-hidden="true">' + esc(c.sufijo) + '</span></div>' : input;
  }
  function campoHTML(c) {
    var id = 'f-' + c.id;
    var describe = (c.ayuda ? id + '-ayuda ' : '') + id + '-error';
    var ayuda = c.ayuda ? '<p class="campo__ayuda" id="' + id + '-ayuda">' + esc(c.ayuda) + '</p>' : '';
    var error = '<p class="campo__error" id="' + id + '-error" hidden></p>';

    if (c.tipo === 'opciones') {
      var n = (c.opciones || []).length;
      return '<fieldset class="campo" id="' + id + '" aria-describedby="' + describe + '"><legend>' + etiquetaDe(c) + '</legend>' + ayuda +
        '<div class="opciones opciones--' + Math.min(n, 3) + '">' + (c.opciones || []).map(function (o, i) {
          return '<label class="opcion"><input type="radio" name="' + id + '" value="' + esc(o) + '"' + (o === c.valor ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
        }).join('') + '</div>' + error + '</fieldset>';
    }
    if (c.tipo === 'lista') {
      return '<fieldset class="campo" id="' + id + '" aria-describedby="' + describe + '"><legend>' + etiquetaDe(c) + '</legend>' + ayuda +
        '<div class="lista" data-lista="' + esc(c.id) + '"></div>' +
        '<button type="button" class="boton-agregar" data-agregar="' + esc(c.id) + '">+ ' + esc(c.agregar || 'Agregar otro') + '</button>' +
        error + '</fieldset>';
    }
    return '<div class="campo"><label for="' + id + '">' + etiquetaDe(c) + '</label>' + ayuda +
      control(c, id, ' aria-describedby="' + describe + '"') + error + '</div>';
  }
  function filaHTML(c, n) {
    var subs = c.subcampos.map(function (s) {
      var id = 'f-' + c.id + '-' + n + '-' + s.id;
      return '<div class="subcampo' + (s.ancho ? ' subcampo--ancho' : '') + '"><label for="' + id + '">' + esc(s.etiqueta) +
        (s.requerido ? '' : ' <span class="opcional">(opc.)</span>') + '</label>' +
        control(s, id, ' data-sub="' + esc(s.id) + '"') + '</div>';
    }).join('');
    return '<div class="fila" data-fila><div class="fila__titulo"><span data-num>' + esc(c.nombreFila || 'Renglón') + ' ' + n + '</span>' +
      '<button type="button" class="fila__quitar" data-quitar>Quitar</button></div>' + subs + '</div>';
  }
  function formulario() {
    var campos = (F.campos || []).map(campoHTML).join('');
    return '<section class="seccion seccion--pedido" id="' + esc(F.id || 'pedido') + '" aria-labelledby="t-pedido"><div class="contenedor">' +
      '<div class="seccion__cabeza"><h2 id="t-pedido">' + esc(F.titulo) + '</h2>' + (F.intro ? '<p>' + esc(F.intro) + '</p>' : '') + '</div>' +
      '<div class="pedido__grid">' +
      '<form class="formulario" id="form-pedido" novalidate>' + campos +
      '<div class="formulario__pie"><button type="submit" class="boton boton--primario boton--bloque">' + iconoWhatsApp + esc(F.boton || 'Preparar mensaje de WhatsApp') + '</button>' +
      '<p class="formulario__nota">Demo: al presionar verás cómo quedaría el mensaje. No se envía nada ni se abre WhatsApp.</p></div>' +
      '</form>' +
      '<aside class="previa" aria-label="Vista previa del mensaje"><p class="previa__titulo">Así se verá tu mensaje</p>' +
      '<div class="chat"><p class="burbuja" id="previa-vivo"></p></div></aside>' +
      '</div></div></section>';
  }

  function horarioUbicacion() {
    var f = filaDeHoy();
    var u = D.ubicacion || {};
    var filas = (D.horario || []).map(function (h) {
      return '<tr' + (h === f ? ' class="hoy"' : '') + '><th scope="row">' + esc(h.dias) + '</th><td>' + esc(h.horas) + '</td></tr>';
    }).join('');
    return '<section class="seccion seccion--alterna" id="horario" aria-labelledby="t-horario"><div class="contenedor">' +
      '<div class="seccion__cabeza"><h2 id="t-horario">' + esc(D.tituloHorario || 'Horario y ubicación') + '</h2></div>' +
      '<div class="horario-ubicacion"><div><table class="horario"><caption class="solo-lectores">Horario de atención</caption><tbody>' + filas + '</tbody></table>' +
      (D.notaHorario ? '<p style="margin-top:12px">' + esc(D.notaHorario) + '</p>' : '') + '</div>' +
      '<div class="ubicacion">' + (u.mapa ? '<img src="' + esc(u.mapa) + '" alt="Mapa ilustrado de la ubicación del negocio" width="600" height="340" loading="lazy">' : '') +
      '<address>' + esc(u.direccion) + '</address>' + (u.referencia ? '<p style="margin:0">' + esc(u.referencia) + '</p>' : '') +
      (u.mapsUrl
        ? '<div><a class="boton boton--secundario boton--chico" href="' + esc(u.mapsUrl) + '" target="_blank" rel="noopener">Cómo llegar</a></div></div>'
        : '<div><button type="button" class="boton boton--secundario boton--chico" data-info="mapa">Cómo llegar</button></div></div>') +
      '</div></div></section>';
  }

  function pie() {
    return '<footer class="pie"><div class="contenedor pie__fila">' +
      '<p style="margin:0"><strong>' + esc(D.nombre) + '</strong> · ' + esc(D.giro) + '</p>' +
      (D.esDemo === false ? '<p style="margin:0">' + esc((D.ubicacion || {}).direccion) + '</p>' :
      '<p style="margin:0"><span class="demo-etiqueta">Demo · Negocio ficticio</span> Marca, dirección y datos de ejemplo. Imágenes ilustrativas creadas para esta demo.</p>' +
      '<p style="margin:0">Página de muestra hecha por Luis Ochoa Balderrama · <a href="' + esc(D.volver || '../../index.html') + '">Ver portafolio</a></p>') +
      '</div></footer>';
  }

  function dialogo() {
    return '<dialog class="dialogo" id="dialogo" aria-labelledby="dialogo-titulo"><div class="dialogo__contenido">' +
      '<h2 id="dialogo-titulo">Vista previa de tu mensaje</h2>' +
      '<p class="dialogo__aviso" id="dialogo-aviso"></p>' +
      '<div class="chat" id="dialogo-chat"><p class="burbuja" id="dialogo-mensaje"></p></div>' +
      '<p class="dialogo__estado" id="dialogo-estado" role="status"></p>' +
      '<div class="dialogo__acciones"><a class="boton boton--primario" id="dialogo-enviar" hidden target="_blank" rel="noopener">' + iconoWhatsApp + 'Enviar por WhatsApp</a>' +
      '<button type="button" class="boton boton--primario" id="dialogo-copiar">Copiar texto</button>' +
      '<button type="button" class="boton boton--secundario" id="dialogo-cerrar">Seguir editando</button></div>' +
      '</div></dialog>';
  }

  function ctaFlotante() {
    var h = D.hero || {};
    return '<div class="cta-flotante" id="cta-flotante"><a class="boton boton--primario boton--bloque" href="#' + esc(F.id || 'pedido') + '">' +
      iconoWhatsApp + esc(D.ctaFlotante || h.cta) + '</a></div>';
  }

  /* ---------- armado ---------- */
  aplicarTema();
  app.innerHTML = '<a class="saltar" href="#' + esc(F.id || 'pedido') + '">Saltar al formulario</a>' +
    barraDemo() + encabezado() + '<main id="contenido">' + hero() + datosRapidos() +
    (D.secciones || []).map(seccion).join('') + formulario() + horarioUbicacion() + '</main>' +
    pie() + dialogo() + ctaFlotante();

  var form = $('#form-pedido');
  var vivo = $('#previa-vivo');
  var dlg = $('#dialogo');

  /* ---------- listas repetibles ---------- */
  function campoPorId(id) { return (F.campos || []).find(function (c) { return c.id === id; }); }
  function renumerar(cont, c) {
    var filas = $all('[data-fila]', cont);
    filas.forEach(function (fila, i) {
      var n = i + 1;
      $('[data-num]', fila).textContent = (c.nombreFila || 'Renglón') + ' ' + n;
      var q = $('[data-quitar]', fila);
      q.setAttribute('aria-label', 'Quitar ' + (c.nombreFila || 'renglón').toLowerCase() + ' ' + n);
      q.hidden = filas.length === 1;
      $all('[data-sub]', fila).forEach(function (el) {
        var nuevo = 'f-' + c.id + '-' + n + '-' + el.getAttribute('data-sub');
        var lab = $('label[for="' + el.id + '"]', fila);
        el.id = nuevo; el.name = nuevo;
        if (lab) lab.setAttribute('for', nuevo);
      });
    });
    var btn = $('[data-agregar="' + c.id + '"]');
    if (btn) btn.hidden = filas.length >= (c.max || 15);
  }
  function agregarFila(c, enfocar) {
    var cont = $('[data-lista="' + c.id + '"]');
    var n = $all('[data-fila]', cont).length + 1;
    cont.insertAdjacentHTML('beforeend', filaHTML(c, n));
    renumerar(cont, c);
    var nueva = cont.lastElementChild;
    if (enfocar) $('input, select', nueva).focus();
    return nueva;
  }
  (F.campos || []).forEach(function (c) {
    if (c.tipo !== 'lista') return;
    for (var i = 0; i < (c.filasIniciales || 1); i++) agregarFila(c, false);
  });
  form.addEventListener('click', function (e) {
    var add = e.target.closest('[data-agregar]');
    if (add) { agregarFila(campoPorId(add.getAttribute('data-agregar')), true); actualizarVivo(); return; }
    var quitar = e.target.closest('[data-quitar]');
    if (quitar) {
      var fila = quitar.closest('[data-fila]');
      var cont = fila.parentNode;
      var c = campoPorId(cont.getAttribute('data-lista'));
      var anterior = fila.previousElementSibling || fila.nextElementSibling;
      fila.remove();
      renumerar(cont, c);
      if (anterior) $('input, select', anterior).focus();
      actualizarVivo();
    }
  });

  /* ---------- lectura y mensaje ---------- */
  function leer() {
    var v = {};
    (F.campos || []).forEach(function (c) {
      var id = 'f-' + c.id;
      if (c.tipo === 'lista') {
        v[c.id] = $all('[data-fila]', $('[data-lista="' + c.id + '"]')).map(function (fila) {
          var r = {};
          $all('[data-sub]', fila).forEach(function (el) { r[el.getAttribute('data-sub')] = el.value.trim(); });
          return r;
        });
      } else if (c.tipo === 'opciones') {
        var m = $('input[name="' + id + '"]:checked', form);
        v[c.id] = m ? m.value : '';
      } else {
        v[c.id] = $('#' + id).value.trim();
      }
    });
    return v;
  }
  function formatear(def, valor) {
    if (!valor) return '';
    var txt = def.sufijo ? valor + ' ' + def.sufijo : valor;
    return def.formato ? def.formato.replace('{v}', txt) : txt;
  }
  function filaConDatos(r, c) {
    // Un renglón cuenta si algún dato es distinto de su valor por defecto
    return c.subcampos.some(function (s) { return r[s.id] && r[s.id] !== String(s.valor == null ? '' : s.valor); });
  }
  function construirMensaje(v) {
    var lineas = [(F.saludo || 'Hola, {negocio}.').replace('{negocio}', D.nombre)];
    (F.campos || []).forEach(function (c) {
      if (c.tipo === 'lista') {
        var filas = v[c.id].filter(function (r) { return filaConDatos(r, c); });
        if (!filas.length) return;
        if (c.tituloMensaje) lineas.push(c.tituloMensaje);
        filas.forEach(function (r, i) {
          var partes = [];
          c.subcampos.forEach(function (s) {
            var t = formatear(s, r[s.id]);
            if (!t) return;
            // "unirConAnterior": pega el valor al dato previo (ej. 2.5 + kg → "2.5 kg")
            if (s.unirConAnterior && partes.length) partes[partes.length - 1] += ' ' + t; else partes.push(t);
          });
          lineas.push((i + 1) + '. ' + partes.join(' · '));
        });
        lineas.push('');
        return;
      }
      var val = v[c.id] || c.siVacio;
      if (!val) return;
      lineas.push((c.etiquetaMensaje || c.etiqueta) + ': ' + formatear(c, val));
    });
    if (lineas[lineas.length - 1] === '') lineas.pop();
    if (F.cierre) { lineas.push(''); lineas.push(F.cierre); }
    return lineas.join('\n');
  }
  function actualizarVivo() { vivo.textContent = construirMensaje(leer()); }

  /* ---------- validación ---------- */
  function marcarError(el, errorEl, msg) {
    if (el) el.setAttribute('aria-invalid', 'true');
    errorEl.textContent = msg; errorEl.hidden = false;
  }
  function validar(v) {
    var primero = null;
    $all('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    $all('.campo__error', form).forEach(function (el) { el.hidden = true; el.textContent = ''; });
    (F.campos || []).forEach(function (c) {
      var id = 'f-' + c.id, err = $('#' + id + '-error');
      if (c.tipo === 'lista') {
        var filas = $all('[data-fila]', $('[data-lista="' + c.id + '"]'));
        var conDatos = 0;
        v[c.id].forEach(function (r, i) {
          if (!filaConDatos(r, c)) return;
          conDatos++;
          c.subcampos.forEach(function (s) {
            var el = $('[data-sub="' + s.id + '"]', filas[i]);
            var malo = (s.requerido && !r[s.id]) || (s.tipo === 'numero' && r[s.id] && !(parseFloat(r[s.id]) > 0));
            if (malo) {
              marcarError(el, err, 'Revisa ' + s.etiqueta.toLowerCase() + ' en ' + (c.nombreFila || 'renglón').toLowerCase() + ' ' + (i + 1) + '.');
              primero = primero || el;
            }
          });
        });
        if (c.requerido && !conDatos) {
          var el0 = $('[data-sub]', filas[0]);
          marcarError(el0, err, c.mensajeError || 'Anota al menos un renglón.');
          primero = primero || el0;
        }
        return;
      }
      var val = v[c.id];
      var ctrl = c.tipo === 'opciones' ? $('input[name="' + id + '"]', form) : $('#' + id);
      if (c.requerido && !val) {
        marcarError(c.tipo === 'opciones' ? $('#' + id) : ctrl, err, c.mensajeError || 'Este dato es necesario.');
        primero = primero || ctrl;
      } else if (c.tipo === 'numero' && val && !(parseFloat(val) > 0)) {
        marcarError(ctrl, err, 'Escribe una cantidad mayor a 0.');
        primero = primero || ctrl;
      }
    });
    return primero;
  }

  /* ---------- diálogo ---------- */
  // Número real del negocio (sólo dígitos con código de país). En las demos va vacío: sólo vista previa.
  var waNegocio = String(D.whatsapp || '').replace(/\D/g, '');
  var modoReal = waNegocio.length >= 10 && waNegocio.length <= 15;
  var avisoPedido = modoReal
    ? 'Revisa tu mensaje. Al presionar “Enviar por WhatsApp” se abrirá la conversación con el negocio.'
    : 'Demostración: en la página real este botón abriría WhatsApp con este texto listo para el negocio. Aquí no se envía nada ni se abre ninguna conversación.';
  function abrirDialogo(titulo, aviso, mensaje) {
    $('#dialogo-titulo').textContent = titulo;
    $('#dialogo-aviso').textContent = aviso;
    $('#dialogo-mensaje').textContent = mensaje || '';
    $('#dialogo-chat').hidden = !mensaje;
    $('#dialogo-copiar').hidden = !mensaje;
    var enviar = $('#dialogo-enviar');
    enviar.hidden = !(mensaje && modoReal);
    if (mensaje && modoReal) enviar.href = 'https://wa.me/' + waNegocio + '?text=' + encodeURIComponent(mensaje); else enviar.removeAttribute('href');
    $('#dialogo-estado').textContent = '';
    $('#dialogo-cerrar').textContent = mensaje ? 'Seguir editando' : 'Cerrar';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    (mensaje ? (modoReal ? $('#dialogo-enviar') : $('#dialogo-copiar')) : $('#dialogo-cerrar')).focus();
  }
  $('#dialogo-cerrar').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('#dialogo-copiar').addEventListener('click', function () {
    var texto = $('#dialogo-mensaje').textContent, estado = $('#dialogo-estado');
    function listo() { estado.textContent = 'Texto copiado.'; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(listo, function () { estado.textContent = 'No se pudo copiar; selecciona el texto manualmente.'; });
    } else {
      var t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', '');
      t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); listo(); } catch (err) { estado.textContent = 'Selecciona el texto para copiarlo.'; }
      t.remove();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = leer();
    var malo = validar(v);
    if (malo) { malo.focus(); return; }
    abrirDialogo('Vista previa de tu mensaje', avisoPedido, construirMensaje(v));
  });
  form.addEventListener('input', actualizarVivo);
  form.addEventListener('change', actualizarVivo);

  document.addEventListener('click', function (e) {
    var info = e.target.closest('[data-info="mapa"]');
    if (info) {
      abrirDialogo('Cómo llegar', 'En la página real este botón abre Google Maps con la ubicación del negocio. En esta demo la dirección es ficticia, así que no se abre ningún mapa.', '');
      return;
    }
    var elegir = e.target.closest('[data-elegir-campo]');
    if (!elegir) return;
    var c = campoPorId(elegir.getAttribute('data-elegir-campo'));
    var valor = elegir.getAttribute('data-elegir-valor');
    var objetivo = null;
    if (!c) return;
    if (c.tipo === 'lista') {
      var sub = elegir.getAttribute('data-elegir-sub');
      var cont = $('[data-lista="' + c.id + '"]');
      var fila = $all('[data-fila]', cont).find(function (f) { return !$('[data-sub="' + sub + '"]', f).value; });
      if (!fila) fila = $all('[data-fila]', cont).length < (c.max || 15) ? agregarFila(c, false) : cont.lastElementChild;
      objetivo = $('[data-sub="' + sub + '"]', fila);
      objetivo.value = valor;
      var siguiente = $all('[data-sub]', fila)[1];
      if (siguiente) objetivo = siguiente;
    } else if (c.tipo === 'opciones') {
      objetivo = $all('input[name="f-' + c.id + '"]', form).find(function (r) { return r.value === valor; });
      if (objetivo) objetivo.checked = true;
    } else {
      objetivo = $('#f-' + c.id); objetivo.value = valor;
    }
    actualizarVivo();
    if (objetivo) objetivo.focus({ preventScroll: true });
    $('#' + (F.id || 'pedido')).scrollIntoView({ block: 'start' });
  });

  /* ---------- CTA flotante: se oculta cuando el formulario está a la vista ---------- */
  var cta = $('#cta-flotante');
  function ajustarAlto() {
    var visible = getComputedStyle(cta).display !== 'none';
    document.documentElement.style.setProperty('--alto-cta', visible ? cta.offsetHeight + 'px' : '0px');
  }
  ajustarAlto();
  window.addEventListener('resize', ajustarAlto);
  if ('IntersectionObserver' in window) {
    var observados = [$('#' + (F.id || 'pedido')), $('.hero__acciones')];
    var enVista = new Set();
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) enVista.add(en.target); else enVista.delete(en.target); });
      var ocultar = enVista.size > 0;
      cta.classList.toggle('oculta', ocultar);
      cta.inert = ocultar;
    });
    observados.forEach(function (el) { if (el) io.observe(el); });
  }

  actualizarVivo();
})();
