/* Test gratuito "¿Tu equipo sirve con alma?" de la portada. Textos en assets/js/i18n/<idioma>.js (I18N.test). */
(function () {
  var T = window.I18N && window.I18N.test;
  var C = window.SITE_CONFIG;
  if (!T) return;
  var answers = [];
  var POINTS = [2, 1, 0];

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }

  function render() {
    var box = document.getElementById('teamTest');
    if (!box) return;
    box.innerHTML = T.items.map(function (q, i) {
      return '<div class="tt-item"><p class="tt-q"><span class="tt-n">' + (i + 1) + '</span>' + esc(q) + '</p>' +
        '<div class="tt-opts" role="group" aria-label="' + esc(q) + '">' +
        T.scale.map(function (lab, v) {
          return '<button type="button" class="tt-opt" data-i="' + i + '" data-v="' + v + '" aria-pressed="false">' + esc(lab) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.tt-opt'); if (!b) return;
      var i = +b.getAttribute('data-i');
      answers[i] = +b.getAttribute('data-v');
      b.parentNode.querySelectorAll('.tt-opt').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      update();
    });
    update();
  }

  function update() {
    var done = answers.filter(function (a) { return a != null; }).length;
    var total = T.items.length;
    var res = document.getElementById('teamTestResult');
    var prog = document.getElementById('teamTestProgress');
    if (prog) prog.textContent = fmt(T.ui.progress, { done: done, total: total });
    if (!res) return;
    if (done < total) { res.hidden = true; return; }
    var score = answers.reduce(function (s, a) { return s + POINTS[a]; }, 0);
    var max = total * 2;
    var level = T.levels.filter(function (l) { return score >= l.min; })[0];
    var weak = T.items.filter(function (q, i) { return answers[i] === 2; });
    var lines = T.items.map(function (q, i) { return '- ' + q + ' → ' + T.scale[answers[i]]; }).join('\n');
    var body = fmt(T.ui.mailBody, { score: score, max: max, level: level.title, lines: lines });
    var mail = 'mailto:' + C.email + '?subject=' + encodeURIComponent(fmt(T.ui.mailSubject, { score: score, max: max })) + '&body=' + encodeURIComponent(body);
    var wa = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(fmt(T.ui.waMsg, { score: score, max: max, level: level.title }));
    res.innerHTML =
      '<p class="tag" style="color:' + level.color + '">' + esc(fmt(T.ui.score, { score: score, max: max })) + '</p>' +
      '<h3 style="font-size:26px">' + esc(level.title) + '</h3>' +
      '<p class="muted" style="font-size:17px">' + esc(level.text) + '</p>' +
      (weak.length ? '<p class="small"><strong>' + esc(T.ui.focus) + '</strong> ' + esc(weak.slice(0, 2).join(' · ')) + '</p>' : '') +
      '<p class="small muted">' + esc(T.ui.next) + '</p>' +
      '<div class="row g10"><a class="btn btn-primary" href="' + mail + '">' + esc(T.ui.mailBtn) + '</a>' +
      '<a class="btn btn-wa" href="' + wa + '" target="_blank" rel="noopener">' + esc(T.ui.waBtn) + '</a></div>';
    res.hidden = false;
  }

  document.addEventListener('DOMContentLoaded', render);
})();
