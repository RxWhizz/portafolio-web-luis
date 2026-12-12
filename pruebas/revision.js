/* Revisión automática de una página (pegar en la consola del navegador).
   Devuelve: desplazamiento horizontal, enlaces/recursos rotos, etiqueta de demo,
   formularios sin destino, enlaces reales de WhatsApp/teléfono, campos sin etiqueta. */
(async () => {
  const r = { pagina: location.pathname, ancho: innerWidth };
  const de = document.documentElement;
  r.sinDesplazamientoHorizontal = de.scrollWidth <= de.clientWidth;
  r.desbordan = [...document.querySelectorAll('body *')].filter(e => {
    const b = e.getBoundingClientRect(); return b.width && b.right > de.clientWidth + 1 && !e.closest('dialog');
  }).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]).slice(0, 5);
  const urls = new Set(); r.anclasRotas = [];
  document.querySelectorAll('a[href]').forEach(a => {
    const h = a.getAttribute('href');
    if (h.startsWith('#')) { if (h.length > 1 && !document.getElementById(h.slice(1))) r.anclasRotas.push(h); }
    else urls.add(a.href);
  });
  document.querySelectorAll('img[src],link[rel=stylesheet],link[rel=icon],script[src]').forEach(e => urls.add(e.src || e.href));
  r.rotos = []; r.externos = [];
  for (const u of urls) {
    if (!u.startsWith(location.origin)) { r.externos.push(u); continue; }
    const res = await fetch(u, { method: 'GET' }); if (!res.ok) r.rotos.push(u + ' → ' + res.status);
  }
  r.recursosRevisados = urls.size;
  const et = document.querySelector('.demo-etiqueta');
  r.etiquetaDemoVisibleArriba = et ? et.getBoundingClientRect().top < 120 && et.textContent.includes('Demo · Negocio ficticio') : null;
  r.formularios = [...document.forms].map(f => ({ action: f.getAttribute('action'), method: f.getAttribute('method') }));
  r.enlacesWhatsAppOTel = [...document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"],a[href^="tel:"],a[href^="mailto:"]')].map(a => a.href);
  r.camposSinEtiqueta = [...document.querySelectorAll('input,select,textarea')].filter(i => i.type !== 'radio' && !(i.labels && i.labels.length) && !i.getAttribute('aria-label')).map(i => i.id);
  r.imagenesSinAlt = [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length;
  const b = document.querySelector('.hero__acciones .boton--primario, .acciones .btn--principal').getBoundingClientRect();
  r.botonPrincipal = { bordeInferiorPx: Math.round(b.bottom + scrollY), visibleSinDesplazar: b.bottom <= innerHeight };
  return r;
})();
