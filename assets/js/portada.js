/* Portada: muestra el contacto sólo si está bien configurado en config/contacto.js */
(function () {
  'use strict';
  var C = window.CONTACTO || {};
  var wa = String(C.whatsapp || '').replace(/\D/g, '');
  var waValido = wa.length >= 10 && wa.length <= 15;
  var correo = String(C.correo || '').trim();
  var correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);

  function enlaceWA() {
    return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(C.mensajeWhatsapp || 'Hola, Luis. Quiero cotizar una página web.');
  }

  document.querySelectorAll('[data-contacto]').forEach(function (zona) {
    var html = '';
    if (waValido) html += '<a class="btn btn--wa" href="' + enlaceWA() + '" target="_blank" rel="noopener">Cotiza por WhatsApp</a>';
    if (correoValido) html += '<a class="btn btn--linea" href="mailto:' + correo + '?subject=' + encodeURIComponent('Cotización de página web') + '">Escríbeme a ' + correo + '</a>';
    if (!html) {
      html = '<p class="contacto-pendiente">Datos de contacto disponibles muy pronto.</p>';
      zona.classList.add('sin-contacto');
    }
    zona.innerHTML = html;
  });

  document.querySelectorAll('[data-zona]').forEach(function (el) {
    if (C.zona) { el.textContent = C.zona; el.hidden = false; }
  });

  if (!waValido && !correoValido && window.console) {
    console.info('[Portafolio] Configura tu WhatsApp o correo en config/contacto.js para mostrar los botones de contacto.');
  }
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
