/* Medición con Google Tag Manager (config.js → gtmId) y aviso de cookies.
   Nada de Google Tag Manager se carga hasta que la persona pulsa «Aceptar» (modo de consentimiento básico).
   Solo se pide permiso para medir visitas: el de publicidad queda siempre denegado.
   Los textos están en assets/js/i18n/<idioma>.js → cookies. */
(function () {
  var C = window.SITE_CONFIG || {};
  var T = (window.I18N && window.I18N.cookies) || {};
  var KEY = 'cookies-medicion';
  var MESES = 12; // pasado este tiempo se vuelve a preguntar
  if (!/^GTM-[A-Z0-9]+$/.test(C.gtmId || '')) return;

  var cargado = false;
  var elegidoAhora = null; // por si el navegador no deja guardar la elección

  function leer() {
    if (elegidoAhora) return elegidoAhora;
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && Date.now() - d.fecha < MESES * 30 * 864e5) return d.valor;
    } catch (e) { /* navegación privada o dato dañado: se pregunta otra vez */ }
    return null;
  }
  function guardar(valor) {
    elegidoAhora = valor;
    try { localStorage.setItem(KEY, JSON.stringify({ valor: valor, fecha: Date.now() })); } catch (e) { /* navegación privada */ }
  }

  function gtag() { window.dataLayer.push(arguments); }
  function cargar() {
    if (cargado) return;
    cargado = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + C.gtmId;
    document.head.appendChild(s);
  }

  function borrarCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^_ga/.test(n)) return;
      ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  var CSS = '.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:70;max-width:560px;margin:0 auto;padding:20px;background:#fff;color:#172038;' +
    'border:1px solid #CFC6B5;border-radius:16px;box-shadow:0 18px 50px rgba(23,32,56,.28);font:16px/1.5 Inter,system-ui,sans-serif}' +
    '.ck p{margin:0 0 14px}.ck a{color:#1F2F5C;font-weight:600}.ck div{display:flex;gap:10px}' +
    '.ck button{flex:1;min-height:48px;padding:10px 16px;border:0;border-radius:999px;background:#1F2F5C;color:#fff;font:700 16px/1.2 Inter,system-ui,sans-serif;cursor:pointer}' +
    '.ck button:hover{background:#141F40}.ck button:focus-visible{outline:3px solid #DCA440;outline-offset:2px}' +
    '.ck-link{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}';

  function aviso(enfocar) {
    if (document.querySelector('.ck')) return;
    var box = document.createElement('section');
    box.className = 'ck';
    box.setAttribute('aria-label', T.titulo);
    var p = document.createElement('p');
    p.textContent = T.texto + ' ';
    var a = document.createElement('a');
    a.href = 'legal.html#cookies';
    a.textContent = T.mas;
    p.appendChild(a);
    var fila = document.createElement('div');
    // «Rechazar» y «Aceptar» tienen el mismo tamaño y color: lo pide la guía de cookies de la AEPD.
    [['no', T.rechazar], ['si', T.aceptar]].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = o[1];
      b.addEventListener('click', function () { elegir(o[0]); box.remove(); });
      fila.appendChild(b);
    });
    box.appendChild(p);
    box.appendChild(fila);
    document.body.insertBefore(box, document.body.firstChild);
    if (enfocar) fila.firstChild.focus();
  }

  function elegir(valor) {
    guardar(valor);
    if (valor === 'si') { cargar(); return; }
    borrarCookies();
    if (cargado) location.reload(); // retira de la página lo que ya se había cargado
  }

  // Enlace permanente en el pie (y en el aviso legal) para cambiar la elección.
  function enlaces() {
    var pie = document.querySelector('.footer .wrap') || document.querySelector('footer');
    var huecos = [].slice.call(document.querySelectorAll('[data-cookies]'));
    if (pie) { var p = document.createElement('p'); pie.appendChild(p); huecos.push(p); }
    huecos.forEach(function (h) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-link';
      b.textContent = T.cambiar;
      b.addEventListener('click', function () { aviso(true); });
      h.appendChild(b);
    });
  }

  // Avisos para Tag Manager. Nunca se envían datos personales ni el texto de los mensajes.
  function evento(nombre, detalle) {
    if (!cargado) return;
    window.dataLayer.push({ event: nombre, detalle: detalle || '' });
  }
  window.MEDICION = { evento: evento };

  var TIENDAS = [[/(^|\.)amazon\.|(^|\.)amzn\./, 'amazon'], [/(^|\.)payhip\.com$/, 'payhip'], [/(^|\.)hotmart\.com$/, 'hotmart']];
  function clics(e) {
    var el = e.target.closest && e.target.closest('a[href], [data-send]');
    if (!el) return;
    var envio = el.getAttribute('data-send');
    if (envio) { evento('clic_cotizacion', envio === 'wa' ? 'whatsapp' : 'correo'); return; }
    if (el.protocol === 'mailto:') { evento('clic_correo'); return; }
    if (el.protocol === 'tel:') { evento('clic_telefono'); return; }
    if (el.hostname === 'wa.me') { evento(el.hasAttribute('data-comprar') ? 'clic_comprar' : 'clic_whatsapp', el.hasAttribute('data-comprar') ? 'ejemplar firmado' : ''); return; }
    if (/(^|\.)substack\.com$/.test(el.hostname)) { evento('clic_newsletter'); return; }
    TIENDAS.forEach(function (t) { if (t[0].test(el.hostname)) evento('clic_comprar', t[1]); });
  }

  function empezar() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    enlaces();
    document.addEventListener('click', clics, true);
    var valor = leer();
    if (valor === 'si') cargar();
    else if (valor !== 'no') aviso(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empezar);
  else empezar();
})();
