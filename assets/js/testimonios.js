/* Formulario de testimonios: arma el texto y lo abre en el correo o WhatsApp. No guarda nada. */
(function () {
  var REL = ['Trabajé en su equipo', 'Fui su alumno', 'Asistí a una conferencia', 'Leí el libro', 'Otro'];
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
    $('photoText').textContent = photo ? ', y la foto o el video que adjunto,' : '';
    $('photoHelp').hidden = !photo;
    var need = [];
    if (!val('nombre')) need.push('tu nombre');
    if (!val('testimonio')) need.push('el testimonio');
    if (!consent) need.push('marcar la autorización');
    var ok = need.length === 0;
    $('missing').textContent = ok ? '' : 'Para enviar falta: ' + need.join(', ') + '.';
    var body = 'Nombre: ' + val('nombre') + '\nCargo y empresa: ' + val('cargo') + '\nCiudad y país: ' + val('ciudad') + '\nRelación: ' + rel +
      '\nFrase: ' + val('frase') + '\n\nTestimonio:\n' + val('testimonio') + '\n\nQué cambió:\n' + val('cambio') +
      (val('extra') ? '\n\nAlgo más:\n' + val('extra') : '') +
      '\n\nAutorizo la publicación con mi nombre y cargo' + (photo ? ' y foto o video (adjunto)' : '') + '.';
    ['sendMail', 'sendWa'].forEach(function (id) { $(id).setAttribute('aria-disabled', ok ? 'false' : 'true'); });
    $('sendMail').href = ok ? SITE.mail('Testimonio — ' + val('nombre'), body) : '#';
    $('sendWa').href = ok ? SITE.wa('Hola Christian, te dejo mi testimonio.\n\n' + body) : '#';
    $('pvFrase').textContent = val('frase') || 'Tu frase aparecerá aquí';
    $('pvTexto').textContent = val('testimonio') || 'Y aquí tu testimonio, tal como lo escribas.';
    $('pvNombre').textContent = val('nombre') || 'Tu nombre';
    $('pvCargo').textContent = val('cargo') || 'Cargo y empresa';
    $('pvRel').textContent = rel || 'Relación';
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
