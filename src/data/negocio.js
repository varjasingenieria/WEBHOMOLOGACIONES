// Datos del negocio. Fuente: docs/briefing.md. No añadir datos que no estén confirmados.
export const NEGOCIO = {
  marca: 'VARJAS INGENIERÍA',
  lema: 'Ingeniería al servicio de lo que necesitas',
  titular: 'Alejandro Varjas Carrasco',
  profesion: 'Ingeniero Técnico Industrial (especialidad Mecánica)',
  colegiado: '3375',
  colegio: 'Colegio Oficial de Graduados e Ingenieros Técnicos Industriales de Jaén (COITI Jaén)',
  colegioCorto: 'COITI Jaén',
  ciudad: 'Jaén',
  telefono: '636 699 032',
  telefonoHref: 'tel:+34636699032',
  email: 'varjasingenieria@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alejandrovarjas',
  // null = pendiente. Se muestran como [PENDIENTE] en la web.
  nif: null,
  domicilio: null,
};

export const waLink = (texto = 'Hola Alejandro, necesito una ficha reducida para…') =>
  `https://wa.me/34636699032?text=${encodeURIComponent(texto)}`;

// Vídeo de fondo del hero. null = todavía no hay archivo (se muestra un fondo y un aviso [PENDIENTE]).
// Cuando exista: guardar en public/video/hero.mp4 (y un póster en public/video/hero.jpg) y poner las rutas aquí.
export const HERO_VIDEO = { src: null, poster: null };


export const FAQ = [
  {
    q: '¿Qué documentación necesito para la ficha reducida?',
    a: 'Foto del permiso de circulación extranjero por las dos caras; el COC o la documentación del fabricante, si la tienes; y fotos del vehículo: exterior, la placa del fabricante con el número de bastidor (VIN) y, si lleva enganche de remolque, la placa del enganche.',
  },
  {
    q: '¿Cuánto tarda?',
    a: '12 horas desde que recibo la documentación completa y el pago (por transferencia bancaria).',
  },
  {
    q: '¿Vale para cualquier provincia?',
    a: 'Sí. La ficha reducida se hace a distancia, por WhatsApp o email, y yo mismo envío la documentación a la estación ITV que elijas.',
  },
  {
    q: '¿Qué pasa si mi coche lleva bola de remolque?',
    a: 'Compruebo que el enganche esté entre los homologados por el fabricante. Si no lo está, puede tratarse de una reforma, y te aviso antes.',
  },
  {
    q: '¿Puedo hacer la ficha reducida de cualquier vehículo?',
    a: 'El vehículo tiene que tener contraseña de homologación. La encontrarás en la placa del fabricante y en la documentación del país de origen. Si no la tiene, es otro trámite: escríbeme y te digo cuál.',
  },
  {
    q: '¿Necesito la ficha reducida si tengo el COC?',
    a: 'Normalmente no. Si tienes dudas, escríbeme y lo miramos.',
  },
];
