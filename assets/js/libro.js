/* Página "Explora el libro": método por pilar, autodiagnóstico y cinco pasos. */
(function () {
  var DATA = [
    { num: '01', name: 'Alma', metaphor: 'la brújula', dark: '#B45309', tint: '#FEF3E2', title: 'Encontrar tu para qué',
      idea: 'Poner alma es hacer algo sabiendo para qué lo haces: la diferencia entre trabajar y servir, entre estar en casa y construir un hogar. El alma no se ve, pero se nota.',
      toolTitle: 'Tu para qué está donde se cruzan tres preguntas',
      tools: [{ h: '¿Qué valoro de verdad?', d: 'Pista: lo que te indigna muestra lo que valoras.' }, { h: '¿Qué sé hacer bien?', d: 'Pregunta a tres personas qué haces mejor que nadie.' }, { h: '¿A quién quiero servir?', d: 'Nadie encuentra sentido viviendo solo para sí mismo.' }],
      quote: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo',
      exTitle: 'La carta desde tus 80 años', ex: 'Imagina que tienes 80 años y escríbete al de hoy: de qué estás orgulloso y a quién ayudaste. Subraya las tres cosas que más se repiten.',
      retoTitle: 'El reto de la abuela Isabel', reto: 'Busca una necesidad concreta en tu barrio, trabajo o familia, y ponte en marcha sin esperar a que nadie te lo pida.',
      storyTitle: 'María Elena Moyano, «Madre Coraje»', story: 'Organizó a las madres de Villa El Salvador para que ningún niño pasara hambre. Cuando una persona sabe para qué vive, el miedo deja de tener la última palabra.',
      signs: ['Un cansancio que no se quita durmiendo', 'El domingo por la noche me pesa', 'Cumplo, pero no vivo', 'Me comparo todo el tiempo', 'Espero que algo de afuera me llene'],
      ok: 'Tu brújula funciona. Sigue cuidándola.', low: 'Tu alma pide atención: empieza por la semana 1 del reto.' },
    { num: '02', name: 'Corazón', metaphor: 'el fuego', dark: '#C2410C', tint: '#FDEDE6', title: 'Volver a sentir',
      idea: 'Si el alma es la brújula, el corazón es el fuego: la pasión, el cariño y la emoción con que haces las cosas. Dos personas pueden hacer la misma tarea con la misma técnica, y el resultado es distinto.',
      toolTitle: 'El corazón se multiplica cuando se comparte',
      tools: [{ h: 'Escuchar de verdad', d: 'Dejar el celular y mirar a los ojos.' }, { h: 'Ponerte en su lugar', d: 'Antes de juzgar, preguntarte qué estará viviendo.' }, { h: 'Perdonar', d: 'Porque tú mereces vivir en paz.' }, { h: 'Expresar el cariño', d: '«Gracias» y «estoy orgulloso de ti», mientras se pueda.' }],
      quote: 'Un corazón apagado no es un corazón muerto',
      exTitle: 'Tres momentos y un gesto', ex: 'Cada noche anota tres momentos buenos del día. Cada día haz un gesto de cariño intencional. Al séptimo día relee tus notas.',
      retoTitle: 'El reto de Rodrigo', reto: 'Invita a alguien a comer un pollo a la brasa. Deja el celular en el bolsillo y pregúntale de verdad cómo está.',
      storyTitle: 'Victoria Santa Cruz', story: 'A los cinco años la rechazaron por ser negra. En lugar de cerrar el corazón, rescató la música y la danza afroperuanas y las llevó al mundo. No negó la herida: la puso a bailar.',
      signs: ['Hago todo en piloto automático', 'Ya nada me emociona', 'Estoy con el cuerpo, pero no con el cariño', 'Me irrito con facilidad', 'Me protejo de todo para no decepcionarme'],
      ok: 'Tu fuego está encendido. Compártelo.', low: 'Un corazón apagado no es un corazón muerto: semana 2 del reto.' },
    { num: '03', name: 'Vida', metaphor: 'el camino', dark: '#2F5BEA', tint: '#EEF3FF', title: 'Actuar hoy',
      idea: 'Poner vida es dejar de pensarlo y empezar a hacerlo. La vida no se ensaya: el alma y el corazón pueden esperar un poco, pero el tiempo no espera a nadie.',
      toolTitle: 'Hábitos, no arranques',
      tools: [{ h: 'Hazlo pequeño', d: 'Diez minutos diarios valen más que tres horas un domingo.' }, { h: 'Misma hora', d: 'Con su lugar en el día, deja de depender del ánimo.' }, { h: 'Lleva la cuenta', d: 'Marca cada día cumplido y no rompas la cadena.' }, { h: 'Cuándo y dónde', d: '«Después de cenar, leo diez minutos en el sillón.»' }],
      quote: 'La claridad no llega antes de actuar; llega mientras actúas',
      exTitle: 'Siete días, siete pasos', ex: 'Elige un sueño que vienes posponiendo. Cada día da un paso de quince minutos hacia él y márcalo en un calendario.',
      retoTitle: 'El reto de tu primera mesa', reto: 'Dgracia abrió con una barra y una sola mesa de plástico. Define la versión más pequeña de tu proyecto y ábrela esta semana.',
      storyTitle: 'Aquilino Flores, Topitop', story: 'Llegó a Lima siendo menor de edad, lavando autos y vendiendo golosinas. Ahorró hasta comprar una máquina de tejer. No esperó el momento perfecto: tejió el primer polo.',
      signs: ['Digo mucho «algún día»', 'Espero el momento perfecto', 'Planeo más de lo que hago', 'Me paraliza el miedo a equivocarme', 'Siento que los días se repiten'],
      ok: 'Estás en marcha. Sostén el hábito.', low: 'Estás viviendo en pausa: semana 3 del reto.' }
  ];
  var STEPS = [
    { name: 'Llorar', color: '#4B5563', q: '¿Qué estoy sintiendo?', d: 'Darte permiso para sentir. Llorar no es debilidad: el dolor que se expresa empieza a sanar; el que se esconde se queda.', g: 'Ponerle nombre y dejarlo salir' },
    { name: 'Secarme las lágrimas', color: '#111827', q: '¿Estoy listo para levantar la mirada?', d: 'No significa que el dolor desapareció. Significa decidir que no va a tener la última palabra.', g: 'Lavarme la cara, abrir la ventana, salir a caminar' },
    { name: 'Alma', color: '#B45309', q: '¿Qué sigue teniendo sentido? ¿Por quién me levanto?', d: 'A veces el para qué de antes sigue intacto; otras veces el dolor revela uno nuevo.', g: 'Escribir mi para qué en una frase' },
    { name: 'Corazón', color: '#C2410C', q: '¿A quién necesito, y quién me necesita?', d: 'Nadie sale solo de un golpe fuerte. El dolor compartido pesa menos.', g: 'Llamar a alguien hoy' },
    { name: 'Vida', color: '#2F5BEA', q: '¿Cuál es el paso más pequeño que puedo dar?', d: 'La vida se reconstruye paso a paso, y el primero siempre es el más difícil.', g: 'Darlo antes de que termine el día' }
  ];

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
        '<p style="font-family:var(--display);font-size:22px;font-style:italic;color:' + c.dark + ';margin-top:4px">«' + c.quote + '»</p>' +
      '</div>' +
      '<div class="stack g14" style="flex:1 1 320px;min-width:0">' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px"><p class="label">Ejercicio de la semana</p><p style="font-size:19px;font-weight:700">' + c.exTitle + '</p><p class="muted">' + c.ex + '</p></div>' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px;background:' + c.tint + '"><p class="label" style="color:' + c.dark + '">' + c.retoTitle + '</p><p>' + c.reto + '</p></div>' +
        '<div class="box" style="padding:24px;gap:6px;border-radius:10px"><p class="label">Historia peruana</p><p style="font-size:18px;font-weight:700">' + c.storyTitle + '</p><p class="muted">' + c.story + '</p></div>' +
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
      var msg = count >= 2 ? d.low : (count === 1 ? 'Una señal: obsérvala esta semana.' : d.ok);
      return '<div class="box" style="padding:26px;gap:12px;border-radius:10px">' +
        '<div class="row" style="justify-content:space-between;align-items:baseline;gap:12px"><h3 style="font-size:26px;color:' + d.dark + '">' + d.name + '</h3><span style="font-weight:700">' + count + '/5</span></div>' +
        '<div class="stack g8">' + items + '</div>' +
        '<p class="mt-auto" style="font-weight:700;color:' + d.dark + '">' + msg + '</p></div>';
    }).join('');
    $('diagWa').href = SITE.wa('Hola Christian, hice el autodiagnóstico. Mis señales: ' + counts.join(', ') + '. ¿Por dónde empiezo?');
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
        '<p class="label">Paso ' + (st.step + 1) + ' · la pregunta</p>' +
        '<p style="font-family:var(--display);font-size:28px;line-height:1.25;font-weight:700">' + s.q + '</p>' +
        '<p class="muted" style="font-size:18px">' + s.d + '</p></div>' +
      '<div class="box" style="flex:1 1 300px;min-width:0;padding:32px;gap:10px;border-radius:10px;background:#FEF3E2">' +
        '<p class="label" style="color:#B45309">Un gesto concreto</p><p style="font-size:22px;font-weight:700">' + s.g + '</p></div></div>';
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
