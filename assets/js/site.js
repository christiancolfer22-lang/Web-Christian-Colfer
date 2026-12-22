/* Comportamiento común a todas las páginas: enlaces desde config.js, selector de idioma, menú móvil y botón flotante de WhatsApp.
   Los textos de cada idioma están en assets/js/i18n/<idioma>.js. */
(function () {
  var C = window.SITE_CONFIG || {};
  var T = (window.I18N && window.I18N.site) || {};
  var LANGS = [{ code: 'es', label: 'ES', name: 'Español' }, { code: 'en', label: 'EN', name: 'English' }, { code: 'fr', label: 'FR', name: 'Français' }, { code: 'pt', label: 'PT', name: 'Português' }];

  function wa(text) {
    return 'https://wa.me/' + C.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function mail(subject, body) {
    var q = [];
    if (subject) q.push('subject=' + encodeURIComponent(subject));
    if (body) q.push('body=' + encodeURIComponent(body));
    return 'mailto:' + C.email + (q.length ? '?' + q.join('&') : '');
  }
  function quoteBody(what) { return T.quoteBody.replace('{what}', what); }

  window.SITE = { wa: wa, mail: mail, config: C };

  function apply(root) {
    root.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(a.getAttribute('data-wa')); });
    root.querySelectorAll('[data-mail]').forEach(function (a) {
      a.href = mail(a.getAttribute('data-subject'), a.getAttribute('data-body'));
    });
    root.querySelectorAll('[data-quote]').forEach(function (a) {
      var what = a.getAttribute('data-quote');
      a.href = mail(T.quoteSubject + what, quoteBody(what));
    });
    root.querySelectorAll('[data-newsletter]').forEach(function (a) { a.href = C.newsletterUrl; });
    root.querySelectorAll('[data-comprar]').forEach(function (a) {
      if (C.libroPagoUrl) { a.href = C.libroPagoUrl; a.target = '_blank'; a.rel = 'noopener'; }
      else { a.href = wa(T.bookMsg); }
    });
    root.querySelectorAll('[data-amazon="es"]').forEach(function (a) { a.href = C.libroAmazonEsUrl; });
    root.querySelectorAll('[data-amazon="us"]').forEach(function (a) { a.href = C.libroAmazonUsUrl; });
    root.querySelectorAll('[data-amazon="en-es"]').forEach(function (a) { a.href = C.libroEnAmazonEsUrl; });
    root.querySelectorAll('[data-amazon="en-us"]').forEach(function (a) { a.href = C.libroEnAmazonUsUrl; });
    root.querySelectorAll('[data-email-text]').forEach(function (a) { a.textContent = C.email; a.href = 'mailto:' + C.email; });
    root.querySelectorAll('[data-tel]').forEach(function (a) { a.textContent = C.telefonoVisible; a.href = 'tel:+' + C.whatsapp; });
    root.querySelectorAll('a[href^="https://wa.me"], a[href^="https://www.linkedin"], a[href^="https://www.amazon"], a[href^="https://amzn"]').forEach(function (a) {
      a.target = '_blank'; a.rel = 'noopener';
    });
  }

  function floatingWhatsApp() {
    var a = document.createElement('a');
    a.className = 'wa-float';
    a.href = wa(T.floatMsg);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', T.floatLabel);
    a.innerHTML = '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2a13.1 13.1 0 0 0 6.6 1.7c7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.4 16 26.4zm6-7.9c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg><span>WhatsApp</span>';
    document.body.appendChild(a);
  }

  // Selector de idioma: enlaza la misma página (y sección) en los otros idiomas.
  // El español vive en la raíz y los demás idiomas en /en/, /fr/ y /pt/.
  function langSwitch() {
    var wrap = document.querySelector('.nav .wrap');
    if (!wrap) return;
    var cur = (document.documentElement.lang || 'es').slice(0, 2);
    var page = location.pathname.split('/').pop() || 'index.html';
    var toRoot = cur === 'es' ? '' : '../';
    var box = document.createElement('div');
    box.className = 'lang-switch';
    var links = LANGS.map(function (l) {
      var href = toRoot + (l.code === 'es' ? '' : l.code + '/') + page;
      var on = l.code === cur;
      return '<a href="' + href + '" hreflang="' + l.code + '" lang="' + l.code + '" title="' + l.name + '"' + (on ? ' aria-current="true"' : '') + '>' +
        '<span class="lang-code">' + l.label + '</span><span class="lang-name">' + l.name + '</span></a>';
    }).join('');
    // En pantallas medianas y móviles se muestra como un botón desplegable (ver styles.css).
    box.innerHTML = '<button type="button" class="lang-btn" aria-expanded="false" aria-label="' + (T.langLabel || 'Idioma') + '">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>' +
      cur.toUpperCase() + '</button><nav class="lang-list" aria-label="' + (T.langLabel || 'Idioma') + '">' + links + '</nav>';
    var btn = box.querySelector('.lang-btn');
    btn.addEventListener('click', function () {
      var open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) { box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
    box.querySelector('.lang-list').addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      if (location.hash) a.href = a.getAttribute('href') + location.hash;
    });
    var toggle = wrap.querySelector('.nav-toggle');
    wrap.insertBefore(box, toggle || null);
  }

  function mobileNav() {
    var btn = document.querySelector('.nav-toggle');
    var menu = document.getElementById('menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(document);
    langSwitch();
    floatingWhatsApp();
    mobileNav();
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
