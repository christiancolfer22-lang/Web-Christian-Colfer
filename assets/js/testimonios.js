/* Formulario de testimonios: arma el texto y lo abre en el correo o WhatsApp. No guarda nada. Textos en assets/js/i18n/<idioma>.js. */
(function () {
  var U = window.I18N.testimonios;
  var REL = U.rel;
  var rel = '';
  var $ = function (id) { return document.getElementById(id); };
  var val = function (id) { return ($(id).value || '').trim(); };

  function renderRel() {
    $('rel').innerHTML = REL.map(function (r) {
      var on = r === rel;
      return '<button type="button" class="chip-btn" data-rel="' + r + '" aria-pressed="' + on + '" style="min-height:44px;padding:8px 16px;font-size:15px;border-color:' + (on ? 'var(--azul)' : 'var(--borde-fuerte)') + '">' + r + '</button>';
    }).join('');
  }

  function update() {
    var photo = $('photo').checked, consent = $('consent').checked;
    var L = U.body;
    $('photoText').textContent = photo ? U.photoText : '';
    $('photoHelp').hidden = !photo;
    var need = [];
    if (!val('nombre')) need.push(U.needName);
    if (!val('testimonio')) need.push(U.needText);
    if (!consent) need.push(U.needConsent);
    var ok = need.length === 0;
    $('missing').textContent = ok ? '' : U.missing + need.join(', ') + '.';
    var body = L.name + ': ' + val('nombre') + '\n' + L.role + ': ' + val('cargo') + '\n' + L.city + ': ' + val('ciudad') + '\n' + L.rel + ': ' + rel +
      '\n' + L.phrase + ': ' + val('frase') + '\n\n' + L.text + ':\n' + val('testimonio') + '\n\n' + L.change + ':\n' + val('cambio') +
      (val('extra') ? '\n\n' + L.extra + ':\n' + val('extra') : '') +
      '\n\n' + (photo ? L.consentPhoto : L.consent);
    ['sendMail', 'sendWa'].forEach(function (id) { $(id).setAttribute('aria-disabled', ok ? 'false' : 'true'); });
    $('sendMail').href = ok ? SITE.mail(U.subject + val('nombre'), body) : '#';
    $('sendWa').href = ok ? SITE.wa(U.waIntro + '\n\n' + body) : '#';
    $('pvFrase').textContent = val('frase') || U.pv.phrase;
    $('pvTexto').textContent = val('testimonio') || U.pv.text;
    $('pvNombre').textContent = val('nombre') || U.pv.name;
    $('pvCargo').textContent = val('cargo') || U.pv.role;
    $('pvRel').textContent = rel || U.pv.rel;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var e = document.querySelector('[data-email-plain]');
    if (e) e.textContent = SITE.config.email;
    renderRel();
    $('rel').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-rel]'); if (!b) return;
      rel = b.getAttribute('data-rel'); renderRel(); update();
    });
    $('form').addEventListener('input', update);
    $('form').addEventListener('change', update);
    $('form').addEventListener('submit', function (ev) { ev.preventDefault(); });
    update();
  });
})();
