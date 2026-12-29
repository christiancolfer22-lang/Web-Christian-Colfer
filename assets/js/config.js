/*
 * CONFIGURACIÓN DEL SITIO
 * ------------------------------------------------------------------
 * Todos los datos de contacto y enlaces externos viven aquí.
 * Cambia un valor en este archivo y se actualiza en todas las páginas.
 *
 * Valores marcados con "PENDIENTE" están por confirmar.
 */
window.SITE_CONFIG = {
  // Número de WhatsApp en formato internacional, solo dígitos (sin +, espacios ni guiones).
  whatsapp: '34641649305',

  // Teléfono tal como se muestra en la web.
  telefonoVisible: '+34 641 649 305',

  // Correo de contacto.
  email: 'christian.colfer22@gmail.com',

  // Botón "Suscríbete" de la newsletter de LinkedIn "Teams with Soul".
  newsletterUrl: 'https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7536561764042440704',

  // PENDIENTE: enlace de pago directo del libro (Stripe Payment Link, PayPal, Hotmart, Gumroad...).
  // Mientras esté vacío, el botón "Pedir ejemplar firmado" abre WhatsApp con un mensaje listo.
  libroPagoUrl: '',

  // Enlaces del libro en Amazon.
  libroAmazonEsUrl: 'https://amzn.eu/d/04kxYvPh',            // España
  libroAmazonUsUrl: 'https://www.amazon.com/dp/B0HWVYCPC4',  // Perú y Estados Unidos

  // Edición en inglés: «Soul, Heart and Life».
  libroEnAmazonEsUrl: 'https://www.amazon.es/dp/B0HWZ6RXK3',  // España
  libroEnAmazonUsUrl: 'https://www.amazon.com/dp/B0HWZ6RXK3', // Estados Unidos y resto del mundo

  // PENDIENTE: dirección del servicio de formularios (p. ej. Formspree: https://formspree.io/f/xxxxxxx).
  // Vacío: el formulario prepara el mensaje y lo abre en WhatsApp o en el correo.
  // Con dirección: aparece «Enviar solicitud» y el mensaje te llega sin abrir otra aplicación.
  formularioUrl: '',

  // Formulario del capítulo gratis en Brevo (página audiolibro.html). El correo se guarda en la lista
  // «Audiolibro» y el audio se abre en la misma página. Vacío: el botón abre la página de Muse.
  capituloUrl: 'https://b714476b.sibforms.com/serve/MUIFAEtza9JK7guDSgK0HpDD4Etw07M7fN5UfgaKrqYfr0OleEGnk7v4VHXS6b8r_d_dYuO7X-EqT1uFLTqF8E4x2PBGNJkL5C0QIt2Tz8ylwDG__-_1wVKC-JmJf6NRW_UNx1FBkZKjQWfjeIcb0SdAwS-0hJC_DP-O5mbUAz1s8prvLFCknZvMRByhWYCL9pGW_mK7WWXwMZ9tWg==',
  capituloCampoNombre: 'NOMBRE',  // nombre del campo en Brevo

  // Código del contenedor de Google Tag Manager (GTM-XXXXXXX).
  // Vacío: no hay medición ni aviso de cookies. Con código: sale el aviso y Google solo se carga si la persona acepta.
  gtmId: 'GTM-T3H8WW2K',

  // PENDIENTE: token de Cloudflare Web Analytics (visitas, sin cookies). Vacío: no se mide nada.
  analiticaToken: '',

  // PENDIENTE: enlace de YouTube del video de conferencia. Vacío: el hueco no se muestra.
  videoConferencia: '',

  // Aviso legal (legal.html). Lo que esté vacío no se muestra. Ojo: lo que escribas aquí es público.
  legal: {
    nif: '',        // PENDIENTE: NIF o NIE
    domicilio: ''   // PENDIENTE: domicilio profesional
  },

  // Redes sociales. Pega el enlace de cada perfil; las vacías no se muestran.
  redes: {
    linkedin: 'https://www.linkedin.com/in/christian-colfer-003137bb/',
    instagram: 'https://www.instagram.com/christian_colfer/',
    youtube: '',     // PENDIENTE
    tiktok: '',      // PENDIENTE
    threads: 'https://www.threads.com/@christian_colfer',
    facebook: 'https://www.facebook.com/share/198RsJwVXr/'
  },

  // PENDIENTE: testimonios reales. Cuando haya al menos uno, aparecen junto a los botones
  // de Conferencias, Coaching y Contacto, y en la sección de testimonios.
  // Formato: { texto: '...', nombre: 'Nombre Apellido', cargo: 'Cargo, empresa' }
  testimonios: []
};
