/* Curso gratuito, reto de 30 días y compromiso. Los textos están en assets/js/i18n/<idioma>.js; el avance se guarda en localStorage. */
(function () {
  var KEY = 'acv-progreso';

  var T = window.I18N.curso;
  var LESSON_STYLE = [
    { min: 8, color: '#4B5563', tint: '#EEF2F7' }, { min: 10, color: '#B45309', tint: '#FEF3E2' },
    { min: 10, color: '#C2410C', tint: '#FDEDE6' }, { min: 10, color: '#2F5BEA', tint: '#EEF3FF' },
    { min: 12, color: '#111827', tint: '#EEF2F7' }, { min: 8, color: '#B45309', tint: '#FEF3E2' }
  ];
  var WEEK_STYLE = [
    { color: '#B45309', tint: '#FEF3E2' }, { color: '#C2410C', tint: '#FDEDE6' }, { color: '#2F5BEA', tint: '#EEF3FF' },
    { color: '#111827', tint: '#EEF2F7' }, { color: '#0F766E', tint: '#E6F6F4' }
  ];
  function merge(list, styles) { return list.map(function (x, i) { var o = {}, k; for (k in styles[i]) o[k] = styles[i][k]; for (k in x) o[k] = x[k]; return o; }); }
  var LESSONS = merge(T.lessons, LESSON_STYLE);
  var WEEKS = merge(T.weeks, WEEK_STYLE);
  var FIELDS = T.fields;
  var TABS = T.tabs;
  var U = T.ui;
  function fmt(str, o) { return String(str).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }

  var saved = load();
  var st = { tab: 0, lesson: saved.lesson || 0, done: saved.done || {}, days: saved.days || {}, f: saved.f || {} };
  var h = (location.hash || '').slice(1);
  TABS.forEach(function (t, i) { if (t.hash === h) st.tab = i; });

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ lesson: st.lesson, done: st.done, days: st.days, f: st.f })); } catch (e) {}
  }

  var app, tabsEl;

  function renderTabs() {
    tabsEl.innerHTML = TABS.map(function (t, i) {
      return '<button class="chip-btn" role="tab" data-tab="' + i + '" aria-pressed="' + (st.tab === i) + '" aria-selected="' + (st.tab === i) + '">' + t.label + '</button>';
    }).join('');
  }

  function renderCurso() {
    var doneCount = LESSONS.filter(function (_, i) { return st.done[i]; }).length;
    var l = LESSONS[st.lesson];
    var isDone = !!st.done[st.lesson];
    var side = LESSONS.map(function (x, i) {
      var on = st.lesson === i, d = !!st.done[i];
      var dot = d ? 'background:#0F766E;color:#fff' : 'background:#fff;color:' + x.color + ';border:2px solid ' + x.color;
      return '<button class="list-btn" data-lesson="' + i + '" aria-pressed="' + on + '" style="border:none;font-weight:' + (on ? 700 : 500) + ';background:' + (on ? '#EEF2F7' : 'transparent') + '">' +
        '<span aria-hidden="true" style="flex:none;width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;' + dot + '">' + (d ? '✓' : i + 1) + '</span>' +
        '<span>' + (i + 1) + '. ' + x.title + '</span></button>';
    }).join('');
    return '<div class="wrap row" style="gap:24px;align-items:flex-start">' +
      '<aside class="box" style="flex:1 1 280px;min-width:0;padding:20px;gap:8px">' +
        '<p class="label">' + U.progress + ' · ' + doneCount + '/6</p>' +
        '<div class="bar" style="height:10px"><div style="width:' + Math.round(doneCount / 6 * 100) + '%;background:#0F766E"></div></div>' + side +
      '</aside>' +
      '<article class="box" style="flex:999 1 560px;min-width:0;padding:36px;gap:18px;border-top:8px solid ' + l.color + '">' +
        '<p class="label" style="color:' + l.color + '">' + fmt(U.lessonOf, { n: st.lesson + 1, min: l.min }) + '</p>' +
        '<h2 style="font-size:clamp(30px,3.6vw,44px);line-height:1.1">' + l.title + '</h2>' +
        '<p style="font-family:var(--display);font-style:italic;font-size:23px;color:' + l.color + '">' + U.q[0] + l.quote + U.q[1] + '</p>' +
        '<div class="stack g12">' + l.points.map(function (p) {
          return '<div style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:10px;height:10px;margin-top:9px;background:' + l.color + ';transform:rotate(45deg)"></span><p>' + p + '</p></div>';
        }).join('') + '</div>' +
        '<div style="background:#F1F4F8;border-radius:16px;padding:18px 20px" class="stack g8"><p class="label">' + U.science + '</p><p class="muted">' + l.science + '</p></div>' +
        '<div class="row g16">' +
          '<div class="stack g8" style="flex:1 1 260px;background:' + l.tint + ';border-radius:16px;padding:20px"><p class="label" style="color:var(--tinta)">' + U.notebook + '</p><ul style="padding-left:20px" class="stack g8">' +
            l.questions.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ul></div>' +
          '<div class="stack g8" style="flex:1 1 260px;background:#F7F8FA;border:2px solid ' + l.color + ';border-radius:16px;padding:20px"><p class="label" style="color:' + l.color + '">' + U.practice + '</p><p style="font-weight:700">' + l.practiceTitle + '</p><p class="muted">' + l.practice + '</p>' +
            (l.link ? '<a class="link-strong" href="' + l.link.href + '">' + l.link.text + '</a>' : '') + '</div>' +
        '</div>' +
        '<div class="row g12" style="justify-content:space-between;align-items:center;border-top:1px solid var(--borde);padding-top:18px">' +
          '<button id="toggleLesson" class="btn" style="border:2px solid #0F766E;font-weight:700;' + (isDone ? 'background:#0F766E;color:#fff' : 'background:#fff;color:#134E4A') + '">' + (isDone ? '✓ ' + U.done : U.markDone) + '</button>' +
          '<button id="nextLesson" class="btn" style="border:2px solid var(--tinta);background:#fff;color:var(--tinta);font-weight:700">' + (st.lesson < 5 ? U.next : U.toChallenge) + '</button>' +
        '</div>' +
      '</article></div>';
  }

  function renderReto() {
    var n = 0, daysDone = 0;
    var weeks = WEEKS.map(function (w) {
      return '<div class="box" style="padding:22px;gap:10px;border-top:6px solid ' + w.color + '"><h3 style="font-size:24px;color:' + w.color + '">' + w.title + '</h3>' +
        w.days.map(function (text) {
          n++; var on = !!st.days[n]; if (on) daysDone++;
          return '<button class="list-btn" data-day="' + n + '" aria-pressed="' + on + '" style="min-height:52px;padding:8px 12px;border-color:' + (on ? w.color : '#EEF2F7') + ';background:' + (on ? w.tint : '#fff') + (on ? ';text-decoration:line-through' : '') + '">' +
            '<span style="flex:none;width:30px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;text-decoration:none;' + (on ? 'background:' + w.color + ';color:#fff' : 'background:' + w.tint + ';color:' + w.color) + '">' + (on ? '✓' : n) + '</span><span>' + text + '</span></button>';
        }).join('') + '</div>';
    }).join('');
    return '<div class="wrap stack g28" style="gap:24px">' +
      '<div class="box row" style="padding:24px 28px;gap:16px 32px;align-items:center;flex-direction:row">' +
        '<div class="stack g8" style="flex:999 1 420px"><p style="font-weight:700">' + fmt(U.daysDone, { n: daysDone }) + '</p>' +
        '<div class="bar" style="height:12px;background:#EEF3FF"><div style="width:' + Math.round(daysDone / 30 * 100) + '%"></div></div>' +
        '<p class="small muted">' + U.challengeNote + '</p></div>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + SITE.wa(U.challengeWaMsg) + '">' + U.challengeWa + '</a>' +
      '</div>' +
      '<div class="cards c280" style="gap:20px">' + weeks + '</div></div>';
  }

  function compromisoText() {
    var c = {}; FIELDS.forEach(function (f) { c[f.id] = (st.f[f.id] || '').trim() || '…'; });
    return c;
  }
  function renderCompromisoCard() {
    var c = compromisoText(), e = {}, k;
    for (k in c) e[k] = esc(c[k]);
    var C = U.card;
    return '<p style="font-family:var(--display);font-size:26px;font-weight:700">' + C.title + '</p>' +
      '<p><strong style="color:#B45309">' + C.soulL + '</strong> ' + fmt(C.soul, e) + '</p>' +
      '<p><strong style="color:#C2410C">' + C.heartL + '</strong> ' + fmt(C.heart, e) + '</p>' +
      '<p><strong style="color:#2F5BEA">' + C.lifeL + '</strong> ' + fmt(C.life, e) + '</p>' +
      '<p><strong>' + C.hurtL + '</strong> ' + C.hurt + '</p>' +
      '<p><strong>' + C.strengthL + '</strong> ' + C.strength + '</p>' +
      '<p class="small muted" style="border-top:1px solid #E3CFA8;padding-top:14px">' + C.sign + '</p>' +
      '<div class="row g10"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + SITE.wa(fmt(C.waMsg, c)) + '">' + C.share + '</a>' +
      '<button type="button" class="btn btn-outline" onclick="window.print()">' + C.print + '</button></div>';
  }
  function renderCompromiso() {
    return '<div class="wrap row" style="gap:32px">' +
      '<div class="box" style="flex:999 1 480px;min-width:0;padding:32px;gap:16px"><h2 style="font-size:34px">' + U.commitTitle + '</h2><p class="muted">' + U.commitIntro + '</p>' +
        FIELDS.map(function (f) {
          return '<div class="field"><label for="f-' + f.id + '">' + f.label + '</label><input class="input" id="f-' + f.id + '" data-field="' + f.id + '" type="text" value="' + esc(st.f[f.id] || '') + '" placeholder="' + esc(f.ph) + '"></div>';
        }).join('') + '</div>' +
      '<div id="compromisoCard" class="box" style="flex:1 1 360px;min-width:0;background:#FEF3E2;padding:32px;align-self:flex-start">' + renderCompromisoCard() + '</div></div>';
  }

  function render() {
    renderTabs();
    app.innerHTML = st.tab === 0 ? renderCurso() : st.tab === 1 ? renderReto() : renderCompromiso();
  }

  document.addEventListener('DOMContentLoaded', function () {
    app = document.getElementById('app');
    tabsEl = document.getElementById('tabs');
    tabsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      st.tab = +b.getAttribute('data-tab');
      history.replaceState(null, '', '#' + TABS[st.tab].hash);
      render();
    });
    app.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lesson]');
      if (b) { st.lesson = +b.getAttribute('data-lesson'); save(); render(); return; }
      b = e.target.closest('[data-day]');
      if (b) { var k = b.getAttribute('data-day'); st.days[k] = !st.days[k]; save(); render(); return; }
      if (e.target.closest('#toggleLesson')) { st.done[st.lesson] = !st.done[st.lesson]; save(); render(); return; }
      if (e.target.closest('#nextLesson')) {
        if (st.lesson < 5) { st.lesson++; save(); render(); app.scrollIntoView({ behavior: 'smooth' }); }
        else { st.tab = 1; history.replaceState(null, '', '#reto'); render(); }
      }
    });
    app.addEventListener('input', function (e) {
      var id = e.target.getAttribute('data-field'); if (!id) return;
      st.f[id] = e.target.value; save();
      document.getElementById('compromisoCard').innerHTML = renderCompromisoCard();
    });
    window.addEventListener('hashchange', function () {
      var hh = (location.hash || '').slice(1);
      TABS.forEach(function (t, i) { if (t.hash === hh) { st.tab = i; render(); } });
    });
    render();
  });
})();
