/* Página del audiolibro: el correo se guarda en la lista de Brevo (config.js → capituloUrl) y el audio se abre en la misma página. */
(function () {
  var C = window.SITE_CONFIG || {};
  var KEY = 'capitulo-gratis';

  function remembered() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) { /* navegación privada */ } }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('[data-capitulo]');
    var box = document.querySelector('[data-audio]');
    if (!form || !box || !C.capituloUrl) return;
    var el = form.elements;

    function unlock(focus) {
      var audio = box.querySelector('audio');
      audio.src = audio.getAttribute('data-src');
      form.hidden = true;
      box.hidden = false;
      if (!focus) return;
      box.querySelector('[role="status"]').focus();
      // Si el navegador no deja que suene solo, quedan los controles para pulsar reproducir.
      var playing = audio.play();
      if (playing && playing.catch) playing.catch(function () {});
    }
    function show(name) {
      form.querySelectorAll('[data-msg]').forEach(function (m) { m.hidden = m.getAttribute('data-msg') !== name; });
    }

    if (remembered()) unlock(false);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var okMail = el.correo.value.trim() !== '' && el.correo.checkValidity();
      el.correo.setAttribute('aria-invalid', okMail ? 'false' : 'true');
      if (!okMail) { show('correo'); el.correo.focus(); return; }
      show('');

      var data = new FormData();
      data.append('EMAIL', el.correo.value.trim());
      if (el.nombre.value.trim()) data.append(C.capituloCampoNombre || 'NOMBRE', el.nombre.value.trim());
      // SI o NO: solo se puede escribir a quien aceptó la newsletter.
      data.append(C.capituloCampoNewsletter || 'NEWSLETTER', el.acepto.checked ? 'SI' : 'NO');
      data.append('email_address_check', el.trampa.value);
      data.append('locale', 'es');

      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      fetch(C.capituloUrl + (C.capituloUrl.indexOf('?') < 0 ? '?' : '&') + 'isAjax=1', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          // El audio solo se abre cuando Brevo confirma que ha guardado el correo.
          if (r && r.errors && r.errors.EMAIL) { el.correo.setAttribute('aria-invalid', 'true'); show('correo'); el.correo.focus(); return; }
          if (!r || r.success !== true) throw new Error('rechazado');
          remember();
          unlock(true);
        })
        .catch(function () { show('error'); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
