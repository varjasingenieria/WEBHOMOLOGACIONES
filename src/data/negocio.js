// Datos del negocio. Fuente: docs/briefing.md. No añadir datos que no estén confirmados.
export const NEGOCIO = {
  marca: 'Homologa Vehículos',
  titular: 'Alejandro Varjas Carrasco',
  profesion: 'Ingeniero Técnico Industrial (especialidad Mecánica)',
  colegiado: '3375',
  colegio: 'Colegio Oficial de Graduados e Ingenieros Técnicos Industriales de Jaén (COITI Jaén)',
  colegioCorto: 'COITI Jaén',
  telefono: '636 699 032',
  email: 'varjasingenieria@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alejandrovarjas',
  // null = pendiente. Se muestran como [PENDIENTE] en la web.
  nif: null,
  domicilio: 'Calle Caballero de Gracia, 50, 2.º, 23650 Torredonjimeno (Jaén)',
};

export const waLink = (texto = 'Hola Alejandro, necesito una ficha reducida para…') =>
  `https://wa.me/34636699032?text=${encodeURIComponent(texto)}`;

// Vídeos de fondo del hero (sin sonido) y sus pósteres.
// Escritorio: horizontal 1280x720. Móvil (pantalla vertical): 720x1280, el coche por fuera y después el volante, en bucle.
export const HERO_VIDEO = {
  src: '/video/hero.mp4',
  poster: '/video/hero.jpg',
  movil: { src: '/video/hero-movil.mp4', poster: '/video/hero-movil.jpg' },
};
// Cuándo se usa el vídeo vertical.
export const MEDIA_MOVIL = '(orientation: portrait) and (max-width: 1024px)';

// Colaboraciones (menú «Colaboración» de la cabecera).
export const COLABORACION = {
  profesionales: {
    titulo: 'Profesionales',
    antetitulo: 'Compraventas, importadores y gestorías',
    h: 'Trabajemos juntos en tus fichas reducidas',
    texto: [
      'Si matriculas vehículos importados cada mes, te interesa tener un ingeniero de confianza: me mandas la documentación por WhatsApp y en 12 horas desde el pago tienes la ficha reducida firmada y enviada a la ITV que elijas.',
      'Para profesionales hay descuentos según el volumen de fichas. Escríbeme y te los cuento.',
    ],
    boton: 'Preguntar por los descuentos',
    mensaje: 'Hola Alejandro, soy profesional y me gustaría trabajar contigo, ¿cuáles son los descuentos por fichas reducidas?',
  },
  talleres: {
    titulo: 'Talleres',
    antetitulo: 'Talleres de reformas',
    h: 'Tú haces la reforma, yo me encargo del papeleo',
    texto: [
      'Preparo y firmo el proyecto técnico cuando la reforma lo requiere y el certificado de final de obra, para que tu cliente pase la ITV con la reforma legalizada.',
      'Escríbeme y te paso la ficha de alta de taller colaborador.',
    ],
    boton: 'Quiero colaborar',
    mensaje: 'Hola Alejandro, tengo un taller y me gustaría colaborar contigo en la homologación de reformas.',
  },
};


export const FAQ = [
  {
    q: '¿Qué documentación necesito para la ficha reducida?',
    a: 'Foto clara del permiso de circulación extranjero por las dos caras; foto de la placa del fabricante; fotos del vehículo (frontal, trasera y los dos laterales); foto de los neumáticos que lleva puestos (si los cuatro son iguales basta con una; si no, una de los delanteros y otra de los traseros) y, si lleva enganche de remolque, foto de la placa del enganche.',
  },
  {
    q: '¿Cuánto tarda?',
    a: 'La ficha reducida, 12 horas desde que recibo la documentación completa y el pago (por transferencia bancaria). Las homologaciones de reformas tienen un plazo de 10 a 12 días, según el laboratorio.',
  },
  {
    q: '¿Haces duplicados de la ficha técnica perdida o deteriorada?',
    a: 'Sí, de vehículos ya matriculados. Cuesta lo mismo que la ficha reducida, 50 € + IVA (60,50 €), y el plazo es de 12 horas desde que recibo la documentación completa y el pago.',
    pendiente: 'documentación necesaria y en qué casos el duplicado lo emite la ITV o la DGT sin ficha de ingeniero',
  },
  {
    q: '¿Hay servicio urgente?',
    a: 'Sí, solo para fichas reducidas y duplicados de ficha técnica: en 2 horas desde que recibo la documentación completa y el pago, con un suplemento de 25 € + IVA. En total, 75 € + IVA (90,75 €). No se ofrece para reformas ni homologaciones.',
    pendiente: 'horario en que se ofrece el servicio urgente',
  },
  {
    q: '¿Vale para cualquier provincia?',
    a: 'Sí. La ficha reducida se hace a distancia, por WhatsApp o email, y yo mismo envío la documentación a la estación ITV que elijas. Las reformas también se hacen en toda España, sin necesidad de ver el vehículo en persona.',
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
    a: 'No. Si tu vehículo tiene el COC (certificado de conformidad europeo), no necesitas ficha reducida para matricularlo. Si tienes dudas, escríbeme y lo miramos.',
  },
  {
    q: '¿Qué es la contraseña de homologación?',
    a: 'Es el código que identifica un tipo de vehículo o de componente homologado. No es de cada unidad, sino del tipo: todos los vehículos fabricados conforme a ese tipo comparten la misma contraseña. En el vehículo aparece en la placa del fabricante y en su documentación; en los componentes suele ir marcada en la propia pieza, con una «e» o una «E» seguida del número del país que la concedió.',
  },
  {
    q: '¿Qué reformas hay que legalizar?',
    a: 'Cualquier modificación de un vehículo ya matriculado que cambie sus características (camperización, suspensión, enganche, neumáticos que no son equivalentes, cambio de motor…). Se rige por el Real Decreto 866/2010 y el Manual de Reformas de Vehículos. Según la reforma, hace falta un informe de conformidad o un proyecto técnico, el certificado del taller y pasar la ITV.',
  },
  {
    q: '¿Cambiar la medida de los neumáticos es una reforma?',
    a: 'Normalmente no, si la nueva medida es equivalente a la de la ficha técnica: diámetro exterior dentro del ±3 % e índice de carga y código de velocidad iguales o superiores. Si no lo es, hay que homologarla como reforma. Puedes comprobarlo con la calculadora de neumáticos equivalentes de esta web.',
  },
];
