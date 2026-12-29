# Web personal · Christian Colfer

Sitio estático (HTML, CSS y JavaScript, sin dependencias) basado en el diseño «Christian Colfer — Conferencista y coach». Publicado en https://christiancolfer.com en cuatro idiomas: español (raíz), inglés (`en/`), francés (`fr/`) y portugués de Brasil (`pt/`).

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Portada: conferencias, coaching y talleres, curso gratis, el libro, sobre mí, newsletter de Substack, testimonios y contacto |
| `curso.html` | Curso gratuito de 6 lecciones, reto de 30 días y «Mi compromiso» (el avance se guarda en el navegador) |
| `libro.html` | El método capítulo por capítulo, autodiagnóstico y cinco pasos cuando la vida duele |
| `audiolibro.html` | Página del audiolibro (`/audiolibro`): capítulo gratis, pistas y compra en Payhip |
| `legal.html` | Aviso legal y privacidad. El NIF y el domicilio se escriben en `config.js` → `legal`; vacíos no se muestran |
| `conferencia-*.html` | Una página por conferencia, con su formulario |
| `talleres-liderazgo-equipos.html` | Taller «La mesa larga» y coaching ejecutivo, con formulario |
| `testimonios.html` | Formulario que arma el testimonio y lo abre en el correo o WhatsApp |

Todas las páginas tienen un botón flotante de WhatsApp y un selector de idioma (ES · EN · FR · PT) que lleva a la misma página en el otro idioma.

## Cambiar datos de contacto y enlaces

Todo está en **`assets/js/config.js`**: número de WhatsApp, correo, enlace de la newsletter de LinkedIn, enlace de pago del libro y enlaces de Amazon del libro en español (España, y Perú y EE. UU.) y de la edición en inglés *Soul, Heart and Life*. Cambias un valor y se actualiza en todas las páginas.

- `libroPagoUrl`: si lo dejas vacío, «Pedir ejemplar firmado» abre WhatsApp con un mensaje listo. Si pegas un enlace de pago (Stripe Payment Link, PayPal, Hotmart, Gumroad…), el botón lleva directamente al pago.

Lo que falta por completar está marcado en el HTML con comentarios `PENDIENTE` (video de conferencia, foto dando una conferencia, próximos artículos y testimonios reales).

## Formulario, medición y video

En `assets/js/config.js`; mientras estén vacíos, la web funciona sin ellos:

- `formularioUrl`: dirección del servicio de formularios (p. ej. Formspree). Vacío, el formulario abre WhatsApp o el correo con el mensaje listo.
- `capituloUrl`: formulario de Brevo que guarda los correos del capítulo gratis (`audiolibro.html`). Vacío, el botón abre la página de Muse. El audio es `assets/audio/antes-de-empezar.mp3`; nunca subas otras pistas del audiolibro, que son de pago.
- `gtmId`: código del contenedor de Google Tag Manager (`GTM-XXXXXXX`). Vacío, no hay medición ni aviso de cookies. Con código, `assets/js/medicion.js` muestra el aviso y solo carga Google si la persona acepta. Avisos (eventos personalizados) que recibe Tag Manager: `clic_whatsapp`, `clic_correo`, `clic_telefono`, `clic_comprar`, `clic_newsletter`, `clic_cotizacion`, `solicitud_enviada` y `capitulo_gratis`; el dato `detalle` dice la tienda o el canal. **En Google Analytics, desactiva «Clics de salida» en la medición mejorada**: los enlaces de WhatsApp llevan dentro el mensaje de la persona.
- `analiticaToken`: token de Cloudflare Web Analytics.
- `videoConferencia`: enlace de YouTube del video de conferencia.

El aviso legal cambia solo según lo que esté activado. `sitemap.xml` lo genera `tools/i18n/build.py`.

## Idiomas

El **español es el original**. Las carpetas `en/`, `fr/` y `pt/` se generan a partir de él; no se editan a mano.

- Textos de las páginas HTML: `tools/i18n/pages.json` (cada texto en español con su traducción).
- Textos del curso, el libro interactivo, los testimonios y los mensajes de WhatsApp y correo: `assets/js/i18n/es.js`, `en.js`, `fr.js` y `pt.js` (misma estructura en los cuatro).

Después de cambiar un texto en español:

```bash
python3 tools/i18n/build.py --check   # lista los textos que aún no tienen traducción
# añade la traducción en tools/i18n/pages.json
python3 tools/i18n/build.py           # regenera en/, fr/ y pt/
```

## Ver en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Publicar gratis con GitHub Pages

1. En GitHub, entra en **Settings → Pages**.
2. En «Build and deployment», elige **Source: Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarda.
3. En un par de minutos la web estará en `https://christiancolfer22-lang.github.io/Web-Christian-Colfer/`.
4. Opcional: en la misma pantalla, «Custom domain» permite usar un dominio propio (p. ej. `christiancolfer.com`).

## Redes, testimonios y test

- **Redes sociales**: en `assets/js/config.js` → `redes`. Pega el enlace de cada perfil; los iconos salen en Contacto y en el pie de página. Las redes vacías no se muestran.
- **Testimonios**: en `assets/js/config.js` → `testimonios`. Con al menos uno, aparecen junto a los botones de Cómo trabajamos, Conferencias, Coaching y Contacto, y en la sección de testimonios (oculta mientras no haya ninguno).
- **Test «¿Tu equipo sirve con alma?»**: preguntas y resultados en `assets/js/i18n/<idioma>.js` → `test`. El visitante puede enviarte su resultado por correo o WhatsApp.
