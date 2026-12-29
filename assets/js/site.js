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
      // Si la página tiene formulario, lleva a él con el tema ya elegido; si no, abre el correo.
      if (!document.querySelector('[data-lead-form]')) { a.href = mail(T.quoteSubject + what, quoteBody(what)); return; }
      a.href = '#contacto';
      a.addEventListener('click', function () {
        var sel = document.getElementById('lf-interes');
        Array.prototype.forEach.call(sel.options, function (o) { if (o.value === what) sel.value = what; });
      });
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
    root.querySelectorAll('[data-legal]').forEach(function (el) {
      var v = (C.legal || {})[el.getAttribute('data-legal')];
      el.hidden = !v;
      if (v) el.querySelector('span').textContent = v;
    });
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
    // Sin etiquetas hreflang, la página solo existe en español (p. ej. comprar.html).
    if (!wrap || !document.querySelector('link[hreflang]')) return;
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

  // Redes sociales: iconos en los elementos [data-social]. Solo salen las redes con enlace en config.js.
  var SOCIAL = {
    linkedin: ['LinkedIn', '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>'],
    instagram: ['Instagram', '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'],
    youtube: ['YouTube', '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 50 50 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 50 50 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>'],
    tiktok: ['TikTok', '<path d="M9 12a4 4 0 1 0 4 4V2h3a5 5 0 0 0 5 5"/>'],
    threads: ['Threads', '<path d="M16.5 11.5c-.4-2.6-2.1-4-4.6-4-2.9 0-4.6 2-4.6 4.6 0 2.4 1.6 4.3 4.3 4.3 2.3 0 3.6-1.3 3.6-3 0-1.9-1.9-2.6-3.6-2.4-1.6.2-2.5 1.2-2.4 2.2"/><path d="M19.5 8.5C18.3 4.9 15.6 3 12 3 6.9 3 4 6.6 4 12s2.9 9 8 9c3.8 0 6.4-1.7 7.3-4.4"/>'],
    facebook: ['Facebook', '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>']
  };
  function socialLinks() {
    var R = C.redes || {};
    var html = Object.keys(SOCIAL).filter(function (k) { return R[k]; }).map(function (k) {
      return '<a href="' + R[k] + '" target="_blank" rel="noopener" aria-label="' + SOCIAL[k][0] + '" title="' + SOCIAL[k][0] + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SOCIAL[k][1] + '</svg></a>';
    }).join('');
    document.querySelectorAll('[data-social]').forEach(function (el) {
      el.innerHTML = html;
      el.hidden = !html;
    });
  }

  // Testimonios reales (config.js). Sin testimonios, sus huecos quedan ocultos.
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function testimonials() {
    var list = (C.testimonios || []).filter(function (t) { return t && t.texto; });
    document.querySelectorAll('[data-proof]').forEach(function (el) {
      if (!list.length) { el.hidden = true; return; }
      var t = list[(parseInt(el.getAttribute('data-proof'), 10) || 0) % list.length];
      el.innerHTML = '<p class="proof-text">“' + esc(t.texto) + '”</p><p class="proof-who">' + esc(t.nombre) + (t.cargo ? ' · ' + esc(t.cargo) : '') + '</p>';
      el.hidden = false;
    });
    document.querySelectorAll('[data-testimonios]').forEach(function (box) {
      var section = box.closest('section');
      if (!list.length) { if (section) section.hidden = true; return; }
      box.innerHTML = list.map(function (t) {
        return '<div class="card soft" style="padding:24px"><p class="quote-mark">“</p><p style="font-size:18px">' + esc(t.texto) + '</p><p class="small muted" style="font-weight:600">' + esc(t.nombre) + (t.cargo ? ' · ' + esc(t.cargo) : '') + '</p></div>';
      }).join('');
    });
  }

  // Muestra u oculta elementos según haya o no un valor en config.js.
  // data-hide-if admite varias claves separadas por espacios: se oculta si alguna tiene valor. Los dos atributos se pueden combinar.
  function conditional() {
    document.querySelectorAll('[data-show-if], [data-hide-if]').forEach(function (el) {
      var show = el.getAttribute('data-show-if');
      var hide = (el.getAttribute('data-hide-if') || '').split(' ');
      el.hidden = !!(show && !C[show]) || hide.some(function (k) { return !!C[k]; });
    });
  }

  // Formulario de contacto: envío directo si hay formularioUrl; si no, prepara el mensaje para WhatsApp o correo.
  function leadForms() {
    document.querySelectorAll('[data-lead-form]').forEach(function (form) {
      var el = form.elements;
      function show(name) {
        form.querySelectorAll('[data-msg]').forEach(function (m) { m.hidden = m.getAttribute('data-msg') !== name; });
      }
      function valid() {
        var bad = [el.nombre, el.contacto].filter(function (i) {
          var empty = !i.value.trim();
          i.setAttribute('aria-invalid', empty ? 'true' : 'false');
          return empty;
        });
        show(bad.length ? 'falta' : '');
        if (bad.length) bad[0].focus();
        return !bad.length;
      }
      function text() {
        return ['nombre', 'contacto', 'interes', 'mensaje'].filter(function (n) { return el[n].value.trim(); }).map(function (n) {
          return form.querySelector('label[for="' + el[n].id + '"]').textContent + ': ' + el[n].value.trim();
        }).join('\n');
      }
      form.querySelectorAll('[data-send]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!valid()) return;
          if (b.getAttribute('data-send') === 'wa') window.open(wa(text()), '_blank', 'noopener');
          else location.href = mail(T.quoteSubject + el.interes.value, text());
        });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!C.formularioUrl || !valid()) return;
        var btn = form.querySelector('[type="submit"]');
        btn.disabled = true;
        fetch(C.formularioUrl, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); show('ok'); if (window.MEDICION) window.MEDICION.evento('solicitud_enviada'); })
          .catch(function () { show('error'); })
          .then(function () { btn.disabled = false; });
      });
    });
  }

  // Video de conferencia (config.js → videoConferencia).
  function talkVideo() {
    var m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(C.videoConferencia || '');
    document.querySelectorAll('[data-video]').forEach(function (box) {
      box.hidden = !m;
      if (m) box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" title="Christian Colfer" loading="lazy" allowfullscreen></iframe>';
    });
  }

  // Medición de visitas sin cookies (config.js → analiticaToken).
  function analytics() {
    if (!C.analiticaToken) return;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: C.analiticaToken }));
    document.head.appendChild(s);
  }

  document.addEventListener('DOMContentLoaded', function () {
    conditional();
    leadForms();
    talkVideo();
    analytics();
    apply(document);
    socialLinks();
    testimonials();
    langSwitch();
    floatingWhatsApp();
    mobileNav();
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
