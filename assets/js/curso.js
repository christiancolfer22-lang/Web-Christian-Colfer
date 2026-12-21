/* Curso gratuito, reto de 30 días y compromiso. El avance se guarda en localStorage. */
(function () {
  var KEY = 'acv-progreso';

  var LESSONS = [
    { title: 'Antes de empezar: vivir a medias', min: 8, color: '#4B5563', tint: '#EEF2F7', quote: 'Si tu vida terminara hoy, ¿podrías decir que la viviste con todo?',
      points: ['Vivimos a medias casi sin darnos cuenta: en el trabajo con la cabeza en otra parte, en familia con los ojos en el celular, con un sueño guardado en un cajón.', 'A veces no es pereza, sino heridas: después de un golpe ponemos solo una parte de nosotros para que no duela tanto. El precio es una vida que se apaga poco a poco.', 'La respuesta está en tres palabras de un vals peruano: el alma es poner propósito, el corazón es ponerle pasión y la vida es ponerle acción hoy.', 'Separados se quedan cortos. Juntos, el trabajo deja de ser una carga y los golpes se vuelven parte de la historia, no su final.'],
      science: 'Este curso resume el libro y sus fuentes. Cada lección trae un dato de investigación para que puedas comprobar que no es solo inspiración.',
      questions: ['¿En qué parte de mi vida estoy poniendo solo la mitad de mí?', '¿Qué le da sentido a mi día?', '¿Qué sueño sigo posponiendo para «cuando llegue el momento»?'],
      practiceTitle: 'Tu punto de partida', practice: 'Haz el autodiagnóstico de la web y anota qué elemento tiene más señales. Ese será tu foco en el reto.', link: { href: 'libro.html#test', text: 'Hacer el autodiagnóstico →' } },
    { title: 'El Alma: encontrar tu para qué', min: 10, color: '#B45309', tint: '#FEF3E2', quote: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo',
      points: ['El alma es la brújula: no te dice cómo dar cada paso, pero sí hacia dónde. Con dirección, el cansancio pesa menos.', 'El propósito no se inventa, se descubre donde se cruzan tres preguntas: qué valoro de verdad, qué sé hacer bien y a quién quiero servir.', 'Tu herida también puede convertirse en tu para qué, como le pasó a Elmer Huerta al ver llegar tarde a una paciente que no sabía qué era un papanicolau.', 'El alma se pone un martes cualquiera. Antes de empezar algo, pregúntate: «¿Para qué estoy haciendo esto, y para quién?».'],
      science: 'Patrick Hill y Nicholas Turiano siguieron durante catorce años a más de seis mil adultos: quienes decían tener un propósito tuvieron menos probabilidades de morir en ese tiempo, a cualquier edad.',
      questions: ['¿Qué me indigna? ¿Qué dice eso de lo que valoro?', '¿Qué me dicen los demás que hago bien?', 'Si mi propósito cupiera en una frase, ¿cuál sería?'],
      practiceTitle: 'La carta desde tus 80 años', practice: 'Imagina que tienes 80 años y escríbete al de hoy: de qué estás orgulloso y a quién ayudaste. Subraya las tres cosas que más se repiten.' },
    { title: 'El Corazón: volver a sentir', min: 10, color: '#C2410C', tint: '#FDEDE6', quote: 'Un corazón apagado no es un corazón muerto',
      points: ['El corazón es el fuego: la pasión y el cariño con que haces las cosas. Las personas olvidan lo que dijiste, pero no cómo las hiciste sentir.', 'Recupera lo que amabas: una hora a la semana para la guitarra, pintar o leer. Quien vuelve a hacer algo con pasión empieza a hacerlo todo con más corazón.', 'El corazón se multiplica cuando se comparte: escuchar de verdad, ponerte en el lugar del otro, perdonar y decir «gracias» mientras se pueda.', 'Los muros que dejan fuera el dolor también dejan fuera la alegría. Un corazón que ha sufrido y vuelve a amar es más sabio y más fuerte.'],
      science: 'Robert Emmons y Michael McCullough pidieron a un grupo anotar cada semana cosas que agradecían: al cabo de diez semanas se sentían mejor con su vida y miraban la semana siguiente con más optimismo.',
      questions: ['¿Qué me hacía perder la noción del tiempo de niño?', '¿A quién necesito decirle algo que nunca le he dicho?', '¿A quién necesito perdonar, incluido yo mismo?'],
      practiceTitle: 'Tres momentos y un gesto', practice: 'Cada noche anota tres momentos buenos del día y haz cada día un gesto de cariño intencional. Al séptimo día, relee tus notas.' },
    { title: 'La Vida: actuar hoy', min: 10, color: '#2F5BEA', tint: '#EEF3FF', quote: 'La claridad no llega antes de actuar; llega mientras actúas',
      points: ['La vida no se ensaya. El alma y el corazón pueden esperar un poco, pero el tiempo no espera a nadie.', 'Regla de los cinco minutos: si algo te importa, dale cinco minutos hoy. La primera línea, la primera llamada, el primer requisito.', 'Hábitos, no arranques: hazlo pequeño, a la misma hora, lleva la cuenta y decide el cuándo y el dónde.', 'Cuando te equivoques: reconoce el error sin castigarte, pregúntate qué aprendiste y da el siguiente paso cuanto antes.'],
      science: 'Un equipo del University College de Londres, dirigido por Phillippa Lally, observó que un hábito tardó en promedio 66 días en volverse automático, y que fallar un día suelto no arruinó el proceso.',
      questions: ['¿Qué sueño llevo más tiempo diciendo «algún día»?', '¿En qué se me van las horas que digo no tener?', '¿Cuál es el primer paso de cinco minutos que puedo dar hoy?'],
      practiceTitle: 'Siete días, siete pasos', practice: 'Elige un solo sueño. Cada día da un paso de quince minutos hacia él y márcalo en un calendario. Al séptimo día decide el paso siguiente.' },
    { title: 'Cuando la vida duele', min: 12, color: '#111827', tint: '#EEF2F7', quote: 'El dolor no es el final de tu historia',
      points: ['Cinco pasos para levantarte: llorar, secarte las lágrimas, alma (recordar el para qué), corazón (abrazar y dejarte abrazar) y vida (dar un paso concreto).', 'No son las etapas del duelo ni una carrera: se va y se viene. Si un día vuelves al primer paso, no has retrocedido.', 'Sirven ante una pérdida, una mala noticia médica, un despido, una meta no lograda o un cuerpo que cambia para siempre.', 'Perdiste un trabajo, no tu valor. Una meta no lograda no te convierte en un fracaso: te convierte en alguien que lo intentó.'],
      science: 'Margaret Stroebe y Henk Schut observaron que quien está de duelo alterna días mirando de frente la pérdida con días ocupándose de seguir viviendo, y que ese ir y venir es sano.',
      questions: ['¿Qué dolor estoy cargando sin haberle dado permiso para salir?', '¿Qué golpe de mi vida terminó enseñándome algo valioso?', '¿A quién acudo cuando todo se derrumba? ¿A quién podría acompañar yo?'],
      practiceTitle: 'Tu historia de levantarte', practice: 'Piensa en un golpe que ya superaste y escríbelo con los cinco pasos. Esa historia es la prueba de que puedes volver a hacerlo.' },
    { title: 'Las manos que nos sostienen', min: 8, color: '#B45309', tint: '#FEF3E2', quote: 'No tienes que ser perfecto para brillar. Tienes que dejarte pulir.',
      points: ['Hay días en que el propósito se nubla, el corazón se cansa y las piernas no quieren seguir. Nadie se sostiene solo todo el tiempo.', 'Para mí esa fuerza viene de Dios: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar» (Mateo 11:28). No necesitas creer lo mismo para que este método te sirva.', 'El diamante nace del carbón bajo presión y solo brilla cuando unas manos pacientes lo pulen. Tus golpes también pueden ser tu pulido.', 'No elegimos todos los capítulos de nuestra vida, pero sí con qué los llenamos.'],
      science: 'Este capítulo no se apoya en un estudio, sino en una historia: la de una madre que recibió abandono y lo devolvió en cuidado.',
      questions: ['¿Dónde están mis raíces cuando mis fuerzas se acaban?', '¿Quién me sostuvo en mis días más difíciles?', '¿A quién puedo sostener yo?'],
      practiceTitle: 'El reto de la mesa larga', practice: 'Reúne a tu gente alrededor de una mesa, pon un festejo o el vals, y que cada uno diga en voz alta quién lo sostuvo en sus días más difíciles. Luego escribe tu compromiso.' }
  ];

  var WEEKS = [
    { title: 'Semana 1 · Alma', color: '#B45309', tint: '#FEF3E2', days: ['Responde por escrito: si tu vida terminara hoy, ¿la viviste con todo?', 'Escribe qué te indigna y qué dice eso de lo que valoras.', 'Pregunta a tres personas qué haces mejor que nadie.', 'Escribe la carta desde tus 80 años.', 'Subraya las tres ideas que más se repiten en tu carta.', 'Reto de la abuela Isabel: atiende una necesidad sin que te lo pidan.', 'Escribe tu para qué en una sola frase.'] },
    { title: 'Semana 2 · Corazón', color: '#C2410C', tint: '#FDEDE6', days: ['Empieza a anotar cada noche tres momentos buenos del día.', 'Recuerda qué te hacía perder la noción del tiempo de niño.', 'Dedica una hora a algo que amabas y dejaste de hacer.', 'Llama a alguien que te sostuvo sin tener la obligación.', 'Di «gracias» mirando a los ojos a alguien de tu trabajo.', 'Escribe a quién necesitas perdonar, incluido tú mismo.', 'Reto de Rodrigo: invita a alguien a comer y deja el celular.'] },
    { title: 'Semana 3 · Vida', color: '#2F5BEA', tint: '#EEF3FF', days: ['Elige un sueño que llevas tiempo diciendo «algún día».', 'Escríbelo y pégalo donde lo veas cada mañana.', 'Dale cinco minutos: la primera llamada o el primer requisito.', 'Anota en qué se te van las horas hoy.', 'Cambia cada «no tengo tiempo» por «no es prioridad».', 'Define tu hábito: pequeño, a la misma hora, con cuándo y dónde.', 'Reto de tu primera mesa: abre la versión más pequeña de tu proyecto.'] },
    { title: 'Semana 4 · Cuando duele', color: '#111827', tint: '#EEF2F7', days: ['Escribe un golpe que ya superaste.', 'Cuéntalo con los cinco pasos.', 'Si hoy algo duele, ponle nombre y déjalo salir.', 'Busca a alguien que está sufriendo y acompáñalo.', 'Pide la cita médica o el chequeo que vienes postergando.', 'Reto de Teresa: cocina la receta de alguien que extrañas y cuenta su historia.', 'Escribe qué golpe de tu vida terminó enseñándote algo.'] },
    { title: 'Cierre · días 29 y 30', color: '#0F766E', tint: '#E6F6F4', days: ['Reto de la mesa larga: reúne a tu gente y que cada uno diga quién lo sostuvo.', 'Relee tu compromiso, celebra lo logrado, perdona lo que no y escribe el del próximo mes.'] }
  ];

  var FIELDS = [
    { id: 'alma', label: 'Mi alma: mi para qué en una frase es…', ph: 'servir a mi familia y a mi equipo…' },
    { id: 'corazon', label: 'Mi corazón: algo que amo y volveré a hacer cada semana…', ph: 'tocar guitarra, bailar salsa…' },
    { id: 'persona', label: 'La persona que voy a cuidar de forma especial…', ph: 'mi madre, mi pareja, un compañero…' },
    { id: 'sueno', label: 'Mi vida: el sueño que voy a empezar es…', ph: 'escribir mi primer curso…' },
    { id: 'paso', label: 'Mi primer paso, mañana mismo, será…', ph: 'hacer la primera llamada…' }
  ];

  var TABS = [{ label: 'Curso gratuito · 6 lecciones', hash: 'curso' }, { label: 'Reto de 30 días', hash: 'reto' }, { label: 'Mi compromiso', hash: 'compromiso' }];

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
        '<p class="label">Tu avance · ' + doneCount + '/6</p>' +
        '<div class="bar" style="height:10px"><div style="width:' + Math.round(doneCount / 6 * 100) + '%;background:#0F766E"></div></div>' + side +
      '</aside>' +
      '<article class="box" style="flex:999 1 560px;min-width:0;padding:36px;gap:18px;border-top:8px solid ' + l.color + '">' +
        '<p class="label" style="color:' + l.color + '">Lección ' + (st.lesson + 1) + ' de 6 · ' + l.min + ' min</p>' +
        '<h2 style="font-size:clamp(30px,3.6vw,44px);line-height:1.1">' + l.title + '</h2>' +
        '<p style="font-family:var(--display);font-style:italic;font-size:23px;color:' + l.color + '">«' + l.quote + '»</p>' +
        '<div class="stack g12">' + l.points.map(function (p) {
          return '<div style="display:flex;gap:14px;align-items:flex-start"><span aria-hidden="true" style="flex:none;width:10px;height:10px;margin-top:9px;background:' + l.color + ';transform:rotate(45deg)"></span><p>' + p + '</p></div>';
        }).join('') + '</div>' +
        '<div style="background:#F1F4F8;border-radius:16px;padding:18px 20px" class="stack g8"><p class="label">Lo dice la ciencia</p><p class="muted">' + l.science + '</p></div>' +
        '<div class="row g16">' +
          '<div class="stack g8" style="flex:1 1 260px;background:' + l.tint + ';border-radius:16px;padding:20px"><p class="label" style="color:var(--tinta)">Para tu cuaderno</p><ul style="padding-left:20px" class="stack g8">' +
            l.questions.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ul></div>' +
          '<div class="stack g8" style="flex:1 1 260px;background:#F7F8FA;border:2px solid ' + l.color + ';border-radius:16px;padding:20px"><p class="label" style="color:' + l.color + '">Práctica</p><p style="font-weight:700">' + l.practiceTitle + '</p><p class="muted">' + l.practice + '</p>' +
            (l.link ? '<a class="link-strong" href="' + l.link.href + '">' + l.link.text + '</a>' : '') + '</div>' +
        '</div>' +
        '<div class="row g12" style="justify-content:space-between;align-items:center;border-top:1px solid var(--borde);padding-top:18px">' +
          '<button id="toggleLesson" class="btn" style="border:2px solid #0F766E;font-weight:700;' + (isDone ? 'background:#0F766E;color:#fff' : 'background:#fff;color:#134E4A') + '">' + (isDone ? '✓ Lección completada' : 'Marcar como completada') + '</button>' +
          '<button id="nextLesson" class="btn" style="border:2px solid var(--tinta);background:#fff;color:var(--tinta);font-weight:700">' + (st.lesson < 5 ? 'Siguiente lección →' : 'Ir al reto de 30 días →') + '</button>' +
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
        '<div class="stack g8" style="flex:999 1 420px"><p style="font-weight:700">Día ' + daysDone + ' de 30 completados</p>' +
        '<div class="bar" style="height:12px;background:#EEF3FF"><div style="width:' + Math.round(daysDone / 30 * 100) + '%"></div></div>' +
        '<p class="small muted">Un paso pequeño cada día. Si fallas uno, vuelve al día siguiente: lo que cuenta es volver.</p></div>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + SITE.wa('Hola Christian, quiero recibir el reto de 30 días de Alma, corazón y vida por WhatsApp.') + '">Recibir el reto por WhatsApp</a>' +
      '</div>' +
      '<div class="cards c280" style="gap:20px">' + weeks + '</div></div>';
  }

  function compromisoText() {
    var c = {}; FIELDS.forEach(function (f) { c[f.id] = (st.f[f.id] || '').trim() || '…'; });
    return c;
  }
  function renderCompromisoCard() {
    var c = compromisoText();
    var msg = 'Hola Christian, este es mi compromiso de 30 días. Alma: ' + c.alma + '. Corazón: ' + c.corazon + ', y cuidaré a ' + c.persona + '. Vida: ' + c.sueno + '; primer paso: ' + c.paso + '.';
    return '<p style="font-family:var(--display);font-size:26px;font-weight:700">Con alma, corazón y vida</p>' +
      '<p><strong style="color:#B45309">Mi alma:</strong> mi para qué es ' + esc(c.alma) + '</p>' +
      '<p><strong style="color:#C2410C">Mi corazón:</strong> cada semana volveré a ' + esc(c.corazon) + ', y cuidaré de forma especial a ' + esc(c.persona) + '</p>' +
      '<p><strong style="color:#2F5BEA">Mi vida:</strong> voy a empezar ' + esc(c.sueno) + '. Mi primer paso, mañana mismo: ' + esc(c.paso) + '</p>' +
      '<p><strong>Cuando duela:</strong> llorar, secarme las lágrimas, alma, corazón y vida.</p>' +
      '<p><strong>Mi fuerza:</strong> cada mañana pondré en las manos que me sostienen lo que soy y lo que hago.</p>' +
      '<p class="small muted" style="border-top:1px solid #E3CFA8;padding-top:14px">Firma: ______________________ · Fecha: ____________</p>' +
      '<div class="row g10"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + SITE.wa(msg) + '">Compartir mi compromiso con Christian</a>' +
      '<button type="button" class="btn btn-outline" onclick="window.print()">Imprimir</button></div>';
  }
  function renderCompromiso() {
    return '<div class="wrap row" style="gap:32px">' +
      '<div class="box" style="flex:999 1 480px;min-width:0;padding:32px;gap:16px"><h2 style="font-size:34px">Mi compromiso de 30 días</h2><p class="muted">Complétalo, cópialo en tu cuaderno, fírmalo y pégalo donde lo veas cada mañana.</p>' +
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
