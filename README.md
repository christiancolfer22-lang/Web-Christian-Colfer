# Web personal · Christian Colfer

Sitio estático en español (HTML, CSS y JavaScript, sin dependencias ni compilación) basado en el diseño «Christian Colfer — Conferencista y coach».

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Portada: conferencias, coaching y talleres, curso gratis, el libro, sobre mí, newsletter de LinkedIn, testimonios y contacto |
| `curso.html` | Curso gratuito de 6 lecciones, reto de 30 días y «Mi compromiso» (el avance se guarda en el navegador) |
| `libro.html` | El método capítulo por capítulo, autodiagnóstico y cinco pasos cuando la vida duele |
| `testimonios.html` | Formulario que arma el testimonio y lo abre en el correo o WhatsApp |

Todas las páginas tienen un botón flotante de WhatsApp.

## Cambiar datos de contacto y enlaces

Todo está en **`assets/js/config.js`**: número de WhatsApp, correo, enlace de la newsletter, enlace de pago del libro y enlaces de Amazon (España, y Perú y EE. UU.). Cambias un valor y se actualiza en todas las páginas.

- `libroPagoUrl`: si lo dejas vacío, «Pedir ejemplar firmado» abre WhatsApp con un mensaje listo. Si pegas un enlace de pago (Stripe Payment Link, PayPal, Hotmart, Gumroad…), el botón lleva directamente al pago.

Lo que falta por completar está marcado en el HTML con comentarios `PENDIENTE` (video de conferencia, foto dando una conferencia, próximos artículos y testimonios reales).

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
