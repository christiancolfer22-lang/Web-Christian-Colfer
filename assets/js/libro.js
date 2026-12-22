/* Página "Explora el libro": método por pilar, autodiagnóstico y cinco pasos. Textos en assets/js/i18n/<idioma>.js. */
(function () {
  var T = window.I18N.libro;
  var U = T.ui;
  var PILLAR_STYLE = [{ num: '01', dark: '#B45309', tint: '#FEF3E2' }, { num: '02', dark: '#C2410C', tint: '#FDEDE6' }, { num: '03', dark: '#2F5BEA', tint: '#EEF3FF' }];
  var STEP_COLORS = ['#4B5563', '#111827', '#B45309', '#C2410C', '#2F5BEA'];
  function merge(list, styles) { return list.map(function (x, i) { var o = {}, k; for (k in styles[i]) o[k] = styles[i][k]; for (k in x) o[k] = x[k]; return o; }); }
  var DATA = merge(T.pillars, PILLAR_STYLE);
  var STEPS = T.steps.map(function (x, i) { var o = { color: STEP_COLORS[i] }; for (var k in x) o[k] = x[k]; return o; });
  function fmt(str, o) { return String(str).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }

  var st = { pillar: 0, step: 0, checks: {} };
  var $ = function (id) { return document.getElementById(id); };

  function renderPillar() {
    $('pillarTabs').innerHTML = DATA.map(function (d, i) {
      var on = i === st.pillar;
      return '<button class="chip-btn" data-pillar="' + i + '" aria-pressed="' + on + '" style="padding:12px 26px;border-color:' + d.dark + ';' + (on ? 'background:' + d.dark + ';color:#fff' : '') + '">' + d.num + ' · ' + d.name + '</button>';
    }).join('');
    var c = DATA[st.pillar];
    $('pillar').innerHTML = '<div class="row" style="gap:20px">' +
      '<div class="box" style="flex:999 1 460px;min-width:0;padding:36px;gap:16px;border-radius:10px;border-top:8px solid ' + c.dark + '">' +
        '<p class="label" style="color:' + c.dark + ';font-size:14px">' + c.name + ' · ' + c.metaphor + '</p>' +
        '<h3 style="font-size:34px;line-height:1.15">' + c.title + '</h3>' +
        '<p class="muted" style="font-size:18px">' + c.idea + '</p>' +
        '<p class="label" style="color:' + c.dark + ';font-size:14px;margin-top:6px">' + c.toolTitle + '</p>' +
        '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">' + c.tools.map(function (t) {
          return '<div class="stack" style="gap:4px;background:' + c.tint + ';border-radius:14px;padding:16px"><p style="font-weight:700">' + t.h + '</p><p class="small muted">' + t.d + '</p></div>';
        }).join('') + '</div>' +
        '<p style="font-family:var(--display);font-size:22px;font-style:italic;color:' + c.dark + ';margin-top:4px">' + U.q[0] + c.quote + U.q[1] + '</p>' +
      '</div>' +
      '<div class="stack g14" style="flex:1 1 320px;min-width:0">' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px"><p class="label">' + U.exercise + '</p><p style="font-size:19px;font-weight:700">' + c.exTitle + '</p><p class="muted">' + c.ex + '</p></div>' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px;background:' + c.tint + '"><p class="label" style="color:' + c.dark + '">' + c.retoTitle + '</p><p>' + c.reto + '</p></div>' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px"><p class="label">' + U.story + '</p><p style="font-size:18px;font-weight:700">' + c.storyTitle + '</p><p class="muted">' + c.story + '</p></div>' +
      '</div></div>';
  }

  function renderDiag() {
    var counts = [];
    $('diag').innerHTML = DATA.map(function (d, gi) {
      var count = 0;
      var items = d.signs.map(function (t, si) {
        var key = gi + '-' + si, on = !!st.checks[key];
        if (on) count++;
        return '<button class="list-btn" data-check="' + key + '" aria-pressed="' + on + '" style="font-size:16px;padding:10px 14px;border-color:' + (on ? d.dark : '#E1E3EA') + ';background:' + (on ? d.tint : '#fff') + '">' +
          '<span aria-hidden="true" style="flex:none;width:22px;height:22px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;color:#fff;border:2px solid ' + d.dark + ';background:' + (on ? d.dark : 'transparent') + '">' + (on ? '✓' : '') + '</span><span>' + t + '</span></button>';
      }).join('');
      counts.push(d.name + ': ' + count + '/5');
      var msg = count >= 2 ? d.low : (count === 1 ? U.oneSign : d.ok);
      return '<div class="box" style="padding:26px;gap:12px;border-radius:10px">' +
        '<div class="row" style="justify-content:space-between;align-items:baseline;gap:12px"><h3 style="font-size:26px;color:' + d.dark + '">' + d.name + '</h3><span style="font-weight:700">' + count + '/5</span></div>' +
        '<div class="stack g8">' + items + '</div>' +
        '<p class="mt-auto" style="font-weight:700;color:' + d.dark + '">' + msg + '</p></div>';
    }).join('');
    $('diagWa').href = SITE.wa(fmt(U.diagWaMsg, { list: counts.join(', ') }));
  }

  function renderSteps() {
    $('steps').innerHTML = STEPS.map(function (s, i) {
      var on = i === st.step;
      return '<button data-step="' + i + '" aria-pressed="' + on + '" style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;min-height:96px;padding:14px 16px;border-radius:16px;font-size:15px;border:2px solid ' + s.color + ';' + (on ? 'background:' + s.color + ';color:#fff' : 'background:#fff;color:#111827') + '">' +
        '<span style="font-family:var(--display);font-size:32px;font-weight:700;line-height:1">' + (i + 1) + '</span><span style="font-weight:700">' + s.name + '</span></button>';
    }).join('');
    var s = STEPS[st.step];
    $('step').innerHTML = '<div class="row" style="gap:20px">' +
      '<div class="box" style="flex:999 1 460px;min-width:0;padding:32px;gap:12px;border-radius:10px;border-left:8px solid ' + s.color + '">' +
        '<p class="label">' + fmt(U.stepQ, { n: st.step + 1 }) + '</p>' +
        '<p style="font-family:var(--display);font-size:28px;line-height:1.25;font-weight:700">' + s.q + '</p>' +
        '<p class="muted" style="font-size:18px">' + s.d + '</p></div>' +
      '<div class="box" style="flex:1 1 300px;min-width:0;padding:32px;gap:10px;border-radius:10px;background:#FEF3E2">' +
        '<p class="label" style="color:#B45309">' + U.gesture + '</p><p style="font-size:22px;font-weight:700">' + s.g + '</p></div></div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderPillar(); renderDiag(); renderSteps();
    document.body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pillar]');
      if (b) { st.pillar = +b.getAttribute('data-pillar'); renderPillar(); return; }
      b = e.target.closest('[data-check]');
      if (b) { var k = b.getAttribute('data-check'); st.checks[k] = !st.checks[k]; renderDiag(); return; }
      b = e.target.closest('[data-step]');
      if (b) { st.step = +b.getAttribute('data-step'); renderSteps(); }
    });
  });
})();
