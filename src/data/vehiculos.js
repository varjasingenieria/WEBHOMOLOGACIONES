// Partes homologables por tipo de vehículo para la sección interactiva.
// confirmada: true  -> reforma que ya se puede anunciar (briefing, apartado 7).
// confirmada: false -> se muestra marcada como [PENDIENTE] hasta que Alejandro confirme que la ofrece.
// "pieza" es el id del grupo SVG que se resalta en el esquema del vehículo.

const ENGANCHE = {
  pieza: 'enganche',
  titulo: 'Enganche de remolque',
  texto:
    'Normalmente no necesita proyecto técnico: basta el informe de conformidad y el certificado del taller que lo instala.',
  confirmada: true,
};
const ESTRIBERAS = {
  pieza: 'estriberas',
  titulo: 'Estriberas y peldaños laterales',
  texto: 'Proyecto técnico, certificado de final de obra y certificado del taller que las monta.',
  confirmada: true,
};
const NEUMATICOS = {
  pieza: 'ruedas',
  titulo: 'Neumáticos y llantas',
  texto: 'Cambio de medidas de neumático o de llanta respecto a las homologadas.',
  confirmada: false,
};
const ILUMINACION = {
  pieza: 'luces',
  titulo: 'Iluminación',
  texto: 'Modificaciones en el alumbrado y la señalización del vehículo.',
  confirmada: false,
  nota: 'no está en la lista de reformas del briefing',
};

export const VEHICULOS = [
  {
    id: 'turismo',
    nombre: 'Turismo',
    confirmado: true,
    partes: [ENGANCHE, NEUMATICOS, ILUMINACION],
  },
  {
    id: 'todoterreno',
    nombre: '4×4',
    confirmado: true,
    partes: [
      { ...ESTRIBERAS },
      {
        pieza: 'suspension',
        titulo: 'Elevación de suspensión',
        texto: 'Cambio de muelles, amortiguadores o kits de elevación.',
        confirmada: false,
      },
      NEUMATICOS,
      {
        pieza: 'defensa',
        titulo: 'Defensas y accesorios 4×4',
        texto: 'Defensas delanteras, protecciones y otros accesorios exteriores.',
        confirmada: false,
      },
      ENGANCHE,
    ],
  },
  {
    id: 'furgoneta',
    nombre: 'Furgoneta / Camper',
    confirmado: true,
    partes: [
      {
        pieza: 'interior',
        titulo: 'Camperización',
        texto:
          'Cama, mueble cocina y equipamiento interior. Proyecto técnico, certificado de final de obra y certificado del taller.',
        confirmada: true,
      },
      { ...ESTRIBERAS },
      {
        pieza: 'plazas',
        titulo: 'Cambio de plazas',
        texto: 'Aumento o reducción del número de asientos.',
        confirmada: false,
      },
      ENGANCHE,
    ],
  },
  {
    id: 'moto',
    nombre: 'Moto',
    confirmado: false,
    partes: [
      { ...NEUMATICOS, pieza: 'ruedas' },
      { ...ILUMINACION },
      {
        pieza: 'suspension',
        titulo: 'Suspensión',
        texto: 'Cambio de horquilla o de amortiguador.',
        confirmada: false,
      },
    ],
  },
];
