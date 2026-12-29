/* Textos de la web en ESPAÑOL. Las demás versiones (en.js, fr.js, pt.js) siguen la misma estructura. */
window.I18N = {
  cookies: {
    titulo: 'Aviso de cookies',
    texto: '¿Me dejas contar las visitas? Con tu permiso uso cookies de Google Analytics para saber qué páginas se leen y mejorar la web. Sin publicidad.',
    mas: 'Más información',
    rechazar: 'Rechazar',
    aceptar: 'Aceptar',
    cambiar: 'Cambiar cookies'
  },
  site: {
    langLabel: 'Idioma',
    quoteSubject: 'Solicitud de cotización: ',
    quoteBody: 'Hola Christian:\n\nMe interesa «{what}».\nEmpresa:\nNúmero de personas:\nFecha y ciudad:\nReto principal del equipo:\n\nGracias.',
    bookMsg: 'Hola Christian, quiero un ejemplar firmado del libro Alma, corazón y vida. ¿Cómo lo hago?',
    floatMsg: 'Hola Christian, vengo de tu web y quiero hacerte una consulta.',
    floatLabel: 'Escríbeme por WhatsApp'
  },
  curso: {
    lessons: [
      { title: 'Antes de empezar: vivir a medias', quote: 'Si tu vida terminara hoy, ¿podrías decir que la viviste con todo?',
        points: ['Vivimos a medias casi sin darnos cuenta: en el trabajo con la cabeza en otra parte, en familia con los ojos en el celular, con un sueño guardado en un cajón.', 'A veces no es pereza, sino heridas: después de un golpe ponemos solo una parte de nosotros para que no duela tanto. El precio es una vida que se apaga poco a poco.', 'La respuesta está en tres palabras de un vals peruano: el alma es poner propósito, el corazón es ponerle pasión y la vida es ponerle acción hoy.', 'Separados se quedan cortos. Juntos, el trabajo deja de ser una carga y los golpes se vuelven parte de la historia, no su final.'],
        science: 'Este curso resume el libro y sus fuentes. Cada lección trae un dato de investigación para que puedas comprobar que no es solo inspiración.',
        questions: ['¿En qué parte de mi vida estoy poniendo solo la mitad de mí?', '¿Qué le da sentido a mi día?', '¿Qué sueño sigo posponiendo para «cuando llegue el momento»?'],
        practiceTitle: 'Tu punto de partida', practice: 'Haz el autodiagnóstico de la web y anota qué elemento tiene más señales. Ese será tu foco en el reto.', link: { href: 'libro.html#test', text: 'Hacer el autodiagnóstico →' } },
      { title: 'El Alma: encontrar tu para qué', quote: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo',
        points: ['El alma es la brújula: no te dice cómo dar cada paso, pero sí hacia dónde. Con dirección, el cansancio pesa menos.', 'El propósito no se inventa, se descubre donde se cruzan tres preguntas: qué valoro de verdad, qué sé hacer bien y a quién quiero servir.', 'Tu herida también puede convertirse en tu para qué, como le pasó a Elmer Huerta al ver llegar tarde a una paciente que no sabía qué era un papanicolau.', 'El alma se pone un martes cualquiera. Antes de empezar algo, pregúntate: «¿Para qué estoy haciendo esto, y para quién?».'],
        science: 'Patrick Hill y Nicholas Turiano siguieron durante catorce años a más de seis mil adultos: quienes decían tener un propósito tuvieron menos probabilidades de morir en ese tiempo, a cualquier edad.',
        questions: ['¿Qué me indigna? ¿Qué dice eso de lo que valoro?', '¿Qué me dicen los demás que hago bien?', 'Si mi propósito cupiera en una frase, ¿cuál sería?'],
        practiceTitle: 'La carta desde tus 80 años', practice: 'Imagina que tienes 80 años y escríbete al de hoy: de qué estás orgulloso y a quién ayudaste. Subraya las tres cosas que más se repiten.' },
      { title: 'El Corazón: volver a sentir', quote: 'Un corazón apagado no es un corazón muerto',
        points: ['El corazón es el fuego: la pasión y el cariño con que haces las cosas. Las personas olvidan lo que dijiste, pero no cómo las hiciste sentir.', 'Recupera lo que amabas: una hora a la semana para la guitarra, pintar o leer. Quien vuelve a hacer algo con pasión empieza a hacerlo todo con más corazón.', 'El corazón se multiplica cuando se comparte: escuchar de verdad, ponerte en el lugar del otro, perdonar y decir «gracias» mientras se pueda.', 'Los muros que dejan fuera el dolor también dejan fuera la alegría. Un corazón que ha sufrido y vuelve a amar es más sabio y más fuerte.'],
        science: 'Robert Emmons y Michael McCullough pidieron a un grupo anotar cada semana cosas que agradecían: al cabo de diez semanas se sentían mejor con su vida y miraban la semana siguiente con más optimismo.',
        questions: ['¿Qué me hacía perder la noción del tiempo de niño?', '¿A quién necesito decirle algo que nunca le he dicho?', '¿A quién necesito perdonar, incluido yo mismo?'],
        practiceTitle: 'Tres momentos y un gesto', practice: 'Cada noche anota tres momentos buenos del día y haz cada día un gesto de cariño intencional. Al séptimo día, relee tus notas.' },
      { title: 'La Vida: actuar hoy', quote: 'La claridad no llega antes de actuar; llega mientras actúas',
        points: ['La vida no se ensaya. El alma y el corazón pueden esperar un poco, pero el tiempo no espera a nadie.', 'Regla de los cinco minutos: si algo te importa, dale cinco minutos hoy. La primera línea, la primera llamada, el primer requisito.', 'Hábitos, no arranques: hazlo pequeño, a la misma hora, lleva la cuenta y decide el cuándo y el dónde.', 'Cuando te equivoques: reconoce el error sin castigarte, pregúntate qué aprendiste y da el siguiente paso cuanto antes.'],
        science: 'Un equipo del University College de Londres, dirigido por Phillippa Lally, observó que un hábito tardó en promedio 66 días en volverse automático, y que fallar un día suelto no arruinó el proceso.',
        questions: ['¿Qué sueño llevo más tiempo diciendo «algún día»?', '¿En qué se me van las horas que digo no tener?', '¿Cuál es el primer paso de cinco minutos que puedo dar hoy?'],
        practiceTitle: 'Siete días, siete pasos', practice: 'Elige un solo sueño. Cada día da un paso de quince minutos hacia él y márcalo en un calendario. Al séptimo día decide el paso siguiente.' },
      { title: 'Cuando la vida duele', quote: 'El dolor no es el final de tu historia',
        points: ['Cinco pasos para levantarte: llorar, secarte las lágrimas, alma (recordar el para qué), corazón (abrazar y dejarte abrazar) y vida (dar un paso concreto).', 'No son las etapas del duelo ni una carrera: se va y se viene. Si un día vuelves al primer paso, no has retrocedido.', 'Sirven ante una pérdida, una mala noticia médica, un despido, una meta no lograda o un cuerpo que cambia para siempre.', 'Perdiste un trabajo, no tu valor. Una meta no lograda no te convierte en un fracaso: te convierte en alguien que lo intentó.'],
        science: 'Margaret Stroebe y Henk Schut observaron que quien está de duelo alterna días mirando de frente la pérdida con días ocupándose de seguir viviendo, y que ese ir y venir es sano.',
        questions: ['¿Qué dolor estoy cargando sin haberle dado permiso para salir?', '¿Qué golpe de mi vida terminó enseñándome algo valioso?', '¿A quién acudo cuando todo se derrumba? ¿A quién podría acompañar yo?'],
        practiceTitle: 'Tu historia de levantarte', practice: 'Piensa en un golpe que ya superaste y escríbelo con los cinco pasos. Esa historia es la prueba de que puedes volver a hacerlo.' },
      { title: 'Las manos que nos sostienen', quote: 'No tienes que ser perfecto para brillar. Tienes que dejarte pulir.',
        points: ['Hay días en que el propósito se nubla, el corazón se cansa y las piernas no quieren seguir. Nadie se sostiene solo todo el tiempo.', 'Para mí esa fuerza viene de Dios: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar» (Mateo 11:28). No necesitas creer lo mismo para que este método te sirva.', 'El diamante nace del carbón bajo presión y solo brilla cuando unas manos pacientes lo pulen. Tus golpes también pueden ser tu pulido.', 'No elegimos todos los capítulos de nuestra vida, pero sí con qué los llenamos.'],
        science: 'Este capítulo no se apoya en un estudio, sino en una historia: la de una madre que recibió abandono y lo devolvió en cuidado.',
        questions: ['¿Dónde están mis raíces cuando mis fuerzas se acaban?', '¿Quién me sostuvo en mis días más difíciles?', '¿A quién puedo sostener yo?'],
        practiceTitle: 'El reto de la mesa larga', practice: 'Reúne a tu gente alrededor de una mesa, pon un festejo o el vals, y que cada uno diga en voz alta quién lo sostuvo en sus días más difíciles. Luego escribe tu compromiso.' }
    ],
    weeks: [
      { title: 'Semana 1 · Alma', days: ['Responde por escrito: si tu vida terminara hoy, ¿la viviste con todo?', 'Escribe qué te indigna y qué dice eso de lo que valoras.', 'Pregunta a tres personas qué haces mejor que nadie.', 'Escribe la carta desde tus 80 años.', 'Subraya las tres ideas que más se repiten en tu carta.', 'Reto de la abuela Isabel: atiende una necesidad sin que te lo pidan.', 'Escribe tu para qué en una sola frase.'] },
      { title: 'Semana 2 · Corazón', days: ['Empieza a anotar cada noche tres momentos buenos del día.', 'Recuerda qué te hacía perder la noción del tiempo de niño.', 'Dedica una hora a algo que amabas y dejaste de hacer.', 'Llama a alguien que te sostuvo sin tener la obligación.', 'Di «gracias» mirando a los ojos a alguien de tu trabajo.', 'Escribe a quién necesitas perdonar, incluido tú mismo.', 'Reto de Rodrigo: invita a alguien a comer y deja el celular.'] },
      { title: 'Semana 3 · Vida', days: ['Elige un sueño que llevas tiempo diciendo «algún día».', 'Escríbelo y pégalo donde lo veas cada mañana.', 'Dale cinco minutos: la primera llamada o el primer requisito.', 'Anota en qué se te van las horas hoy.', 'Cambia cada «no tengo tiempo» por «no es prioridad».', 'Define tu hábito: pequeño, a la misma hora, con cuándo y dónde.', 'Reto de tu primera mesa: abre la versión más pequeña de tu proyecto.'] },
      { title: 'Semana 4 · Cuando duele', days: ['Escribe un golpe que ya superaste.', 'Cuéntalo con los cinco pasos.', 'Si hoy algo duele, ponle nombre y déjalo salir.', 'Busca a alguien que está sufriendo y acompáñalo.', 'Pide la cita médica o el chequeo que vienes postergando.', 'Reto de Teresa: cocina la receta de alguien que extrañas y cuenta su historia.', 'Escribe qué golpe de tu vida terminó enseñándote algo.'] },
      { title: 'Cierre · días 29 y 30', days: ['Reto de la mesa larga: reúne a tu gente y que cada uno diga quién lo sostuvo.', 'Relee tu compromiso, celebra lo logrado, perdona lo que no y escribe el del próximo mes.'] }
    ],
    fields: [
      { id: 'alma', label: 'Mi alma: mi para qué en una frase es…', ph: 'servir a mi familia y a mi equipo…' },
      { id: 'corazon', label: 'Mi corazón: algo que amo y volveré a hacer cada semana…', ph: 'tocar guitarra, bailar salsa…' },
      { id: 'persona', label: 'La persona que voy a cuidar de forma especial…', ph: 'mi madre, mi pareja, un compañero…' },
      { id: 'sueno', label: 'Mi vida: el sueño que voy a empezar es…', ph: 'escribir mi primer curso…' },
      { id: 'paso', label: 'Mi primer paso, mañana mismo, será…', ph: 'hacer la primera llamada…' }
    ],
    tabs: [{ label: 'Curso gratuito · 6 lecciones', hash: 'curso' }, { label: 'Reto de 30 días', hash: 'reto' }, { label: 'Mi compromiso', hash: 'compromiso' }],
    ui: {
      q: ['«', '»'],
      progress: 'Tu avance',
      lessonOf: 'Lección {n} de 6 · {min} min',
      science: 'Lo dice la ciencia',
      notebook: 'Para tu cuaderno',
      practice: 'Práctica',
      done: 'Lección completada',
      markDone: 'Marcar como completada',
      next: 'Siguiente lección →',
      toChallenge: 'Ir al reto de 30 días →',
      daysDone: 'Día {n} de 30 completados',
      challengeNote: 'Un paso pequeño cada día. Si fallas uno, vuelve al día siguiente: lo que cuenta es volver.',
      challengeWaMsg: 'Hola Christian, quiero recibir el reto de 30 días de Alma, corazón y vida por WhatsApp.',
      challengeWa: 'Recibir el reto por WhatsApp',
      commitTitle: 'Mi compromiso de 30 días',
      commitIntro: 'Complétalo, cópialo en tu cuaderno, fírmalo y pégalo donde lo veas cada mañana.',
      card: {
        title: 'Con alma, corazón y vida',
        soulL: 'Mi alma:', soul: 'mi para qué es {alma}',
        heartL: 'Mi corazón:', heart: 'cada semana volveré a {corazon}, y cuidaré de forma especial a {persona}',
        lifeL: 'Mi vida:', life: 'voy a empezar {sueno}. Mi primer paso, mañana mismo: {paso}',
        hurtL: 'Cuando duela:', hurt: 'llorar, secarme las lágrimas, alma, corazón y vida.',
        strengthL: 'Mi fuerza:', strength: 'cada mañana pondré en las manos que me sostienen lo que soy y lo que hago.',
        sign: 'Firma: ______________________ · Fecha: ____________',
        waMsg: 'Hola Christian, este es mi compromiso de 30 días. Alma: {alma}. Corazón: {corazon}, y cuidaré a {persona}. Vida: {sueno}; primer paso: {paso}.',
        share: 'Compartir mi compromiso con Christian',
        print: 'Imprimir'
      }
    }
  },
  libro: {
    pillars: [
      { name: 'Alma', metaphor: 'la brújula', title: 'Encontrar tu para qué',
        idea: 'Poner alma es hacer algo sabiendo para qué lo haces: la diferencia entre trabajar y servir, entre estar en casa y construir un hogar. El alma no se ve, pero se nota.',
        toolTitle: 'Tu para qué está donde se cruzan tres preguntas',
        tools: [{ h: '¿Qué valoro de verdad?', d: 'Pista: lo que te indigna muestra lo que valoras.' }, { h: '¿Qué sé hacer bien?', d: 'Pregunta a tres personas qué haces mejor que nadie.' }, { h: '¿A quién quiero servir?', d: 'Nadie encuentra sentido viviendo solo para sí mismo.' }],
        quote: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo',
        exTitle: 'La carta desde tus 80 años', ex: 'Imagina que tienes 80 años y escríbete al de hoy: de qué estás orgulloso y a quién ayudaste. Subraya las tres cosas que más se repiten.',
        retoTitle: 'El reto de la abuela Isabel', reto: 'Busca una necesidad concreta en tu barrio, trabajo o familia, y ponte en marcha sin esperar a que nadie te lo pida.',
        storyTitle: 'María Elena Moyano, «Madre Coraje»', story: 'Organizó a las madres de Villa El Salvador para que ningún niño pasara hambre. Cuando una persona sabe para qué vive, el miedo deja de tener la última palabra.',
        signs: ['Un cansancio que no se quita durmiendo', 'El domingo por la noche me pesa', 'Cumplo, pero no vivo', 'Me comparo todo el tiempo', 'Espero que algo de afuera me llene'],
        ok: 'Tu brújula funciona. Sigue cuidándola.', low: 'Tu alma pide atención: empieza por la semana 1 del reto.' },
      { name: 'Corazón', metaphor: 'el fuego', title: 'Volver a sentir',
        idea: 'Si el alma es la brújula, el corazón es el fuego: la pasión, el cariño y la emoción con que haces las cosas. Dos personas pueden hacer la misma tarea con la misma técnica, y el resultado es distinto.',
        toolTitle: 'El corazón se multiplica cuando se comparte',
        tools: [{ h: 'Escuchar de verdad', d: 'Dejar el celular y mirar a los ojos.' }, { h: 'Ponerte en su lugar', d: 'Antes de juzgar, preguntarte qué estará viviendo.' }, { h: 'Perdonar', d: 'Porque tú mereces vivir en paz.' }, { h: 'Expresar el cariño', d: '«Gracias» y «estoy orgulloso de ti», mientras se pueda.' }],
        quote: 'Un corazón apagado no es un corazón muerto',
        exTitle: 'Tres momentos y un gesto', ex: 'Cada noche anota tres momentos buenos del día. Cada día haz un gesto de cariño intencional. Al séptimo día relee tus notas.',
        retoTitle: 'El reto de Rodrigo', reto: 'Invita a alguien a comer un pollo a la brasa. Deja el celular en el bolsillo y pregúntale de verdad cómo está.',
        storyTitle: 'Victoria Santa Cruz', story: 'A los cinco años la rechazaron por ser negra. En lugar de cerrar el corazón, rescató la música y la danza afroperuanas y las llevó al mundo. No negó la herida: la puso a bailar.',
        signs: ['Hago todo en piloto automático', 'Ya nada me emociona', 'Estoy con el cuerpo, pero no con el cariño', 'Me irrito con facilidad', 'Me protejo de todo para no decepcionarme'],
        ok: 'Tu fuego está encendido. Compártelo.', low: 'Un corazón apagado no es un corazón muerto: semana 2 del reto.' },
      { name: 'Vida', metaphor: 'el camino', title: 'Actuar hoy',
        idea: 'Poner vida es dejar de pensarlo y empezar a hacerlo. La vida no se ensaya: el alma y el corazón pueden esperar un poco, pero el tiempo no espera a nadie.',
        toolTitle: 'Hábitos, no arranques',
        tools: [{ h: 'Hazlo pequeño', d: 'Diez minutos diarios valen más que tres horas un domingo.' }, { h: 'Misma hora', d: 'Con su lugar en el día, deja de depender del ánimo.' }, { h: 'Lleva la cuenta', d: 'Marca cada día cumplido y no rompas la cadena.' }, { h: 'Cuándo y dónde', d: '«Después de cenar, leo diez minutos en el sillón.»' }],
        quote: 'La claridad no llega antes de actuar; llega mientras actúas',
        exTitle: 'Siete días, siete pasos', ex: 'Elige un sueño que vienes posponiendo. Cada día da un paso de quince minutos hacia él y márcalo en un calendario.',
        retoTitle: 'El reto de tu primera mesa', reto: 'Dgracia abrió con una barra y una sola mesa de plástico. Define la versión más pequeña de tu proyecto y ábrela esta semana.',
        storyTitle: 'Aquilino Flores, Topitop', story: 'Llegó a Lima siendo menor de edad, lavando autos y vendiendo golosinas. Ahorró hasta comprar una máquina de tejer. No esperó el momento perfecto: tejió el primer polo.',
        signs: ['Digo mucho «algún día»', 'Espero el momento perfecto', 'Planeo más de lo que hago', 'Me paraliza el miedo a equivocarme', 'Siento que los días se repiten'],
        ok: 'Estás en marcha. Sostén el hábito.', low: 'Estás viviendo en pausa: semana 3 del reto.' }
    ],
    steps: [
      { name: 'Llorar', q: '¿Qué estoy sintiendo?', d: 'Darte permiso para sentir. Llorar no es debilidad: el dolor que se expresa empieza a sanar; el que se esconde se queda.', g: 'Ponerle nombre y dejarlo salir' },
      { name: 'Secarme las lágrimas', q: '¿Estoy listo para levantar la mirada?', d: 'No significa que el dolor desapareció. Significa decidir que no va a tener la última palabra.', g: 'Lavarme la cara, abrir la ventana, salir a caminar' },
      { name: 'Alma', q: '¿Qué sigue teniendo sentido? ¿Por quién me levanto?', d: 'A veces el para qué de antes sigue intacto; otras veces el dolor revela uno nuevo.', g: 'Escribir mi para qué en una frase' },
      { name: 'Corazón', q: '¿A quién necesito, y quién me necesita?', d: 'Nadie sale solo de un golpe fuerte. El dolor compartido pesa menos.', g: 'Llamar a alguien hoy' },
      { name: 'Vida', q: '¿Cuál es el paso más pequeño que puedo dar?', d: 'La vida se reconstruye paso a paso, y el primero siempre es el más difícil.', g: 'Darlo antes de que termine el día' }
    ],
    ui: {
      q: ['«', '»'],
      exercise: 'Ejercicio de la semana',
      story: 'Historia peruana',
      oneSign: 'Una señal: obsérvala esta semana.',
      diagWaMsg: 'Hola Christian, hice el autodiagnóstico. Mis señales: {list}. ¿Por dónde empiezo?',
      stepQ: 'Paso {n} · la pregunta',
      gesture: 'Un gesto concreto'
    }
  },
  testimonios: {
    rel: ['Trabajé en su equipo', 'Fui su alumno', 'Asistí a una conferencia', 'Leí el libro', 'Otro'],
    photoText: ', y la foto o el video que adjunto,',
    needName: 'tu nombre',
    needText: 'el testimonio',
    needConsent: 'marcar la autorización',
    missing: 'Para enviar falta: ',
    subject: 'Testimonio — ',
    waIntro: 'Hola Christian, te dejo mi testimonio.',
    body: {
      name: 'Nombre', role: 'Cargo y empresa', city: 'Ciudad y país', rel: 'Relación', phrase: 'Frase',
      text: 'Testimonio', change: 'Qué cambió', extra: 'Algo más',
      consent: 'Autorizo la publicación con mi nombre y cargo.',
      consentPhoto: 'Autorizo la publicación con mi nombre y cargo y foto o video (adjunto).'
    },
    pv: { phrase: 'Tu frase aparecerá aquí', text: 'Y aquí tu testimonio, tal como lo escribas.', name: 'Tu nombre', role: 'Cargo y empresa', rel: 'Relación' }
  }
};

// Test de la portada «¿Tu equipo sirve con alma?» (assets/js/test-equipo.js).
window.I18N.test = {
  "items": [
    "Mi equipo sabe para qué hace su trabajo, más allá de las tareas.",
    "La gente se ayuda entre áreas sin que nadie lo pida.",
    "Cuando algo sale mal con un cliente, el equipo lo resuelve sin buscar culpables.",
    "Las personas se sienten escuchadas por su jefe directo.",
    "Celebramos los logros, aunque sean pequeños.",
    "Quien llega nuevo aprende rápido porque alguien lo acompaña.",
    "Los clientes nombran a personas del equipo en sus reseñas.",
    "La gente se queda: la rotación no nos preocupa."
  ],
  "scale": [
    "Sí",
    "A veces",
    "No"
  ],
  "levels": [
    {
      "min": 13,
      "color": "#0F766E",
      "title": "Tu equipo ya sirve con alma",
      "text": "Tenéis una base sólida. El reto ahora es que no dependa de unas pocas personas y que se mantenga cuando llegan la presión o los cambios."
    },
    {
      "min": 7,
      "color": "#B45309",
      "title": "Hay alma, pero no siempre se nota",
      "text": "El equipo tiene buena voluntad, pero el clima depende del día y de quién esté al mando. Unos pocos hábitos compartidos marcan la diferencia."
    },
    {
      "min": 0,
      "color": "#C2410C",
      "title": "El equipo necesita volver a encontrarse",
      "text": "Es probable que el cliente ya lo esté notando. No es culpa de nadie: es la señal de que toca cuidar primero al equipo para que el equipo cuide al cliente."
    }
  ],
  "ui": {
    "progress": "{done} de {total} respondidas",
    "score": "Tu resultado: {score} de {max}",
    "focus": "Por dónde empezar:",
    "next": "Envíame tu resultado y te respondo personalmente con una recomendación para tu equipo.",
    "mailBtn": "Recibir mi recomendación por correo",
    "waBtn": "Comentarlo por WhatsApp",
    "mailSubject": "Test «¿Tu equipo sirve con alma?»: {score}/{max}",
    "mailBody": "Hola Christian:\n\nHice el test de tu web. Resultado: {score}/{max} ({level}).\n\n{lines}\n\nMi nombre:\nEmpresa y cargo:\nTamaño del equipo:\n\n¿Qué me recomiendas?",
    "waMsg": "Hola Christian, hice el test «¿Tu equipo sirve con alma?»: {score}/{max} ({level}). ¿Lo comentamos?"
  }
};
