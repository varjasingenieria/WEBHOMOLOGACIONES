// Reformas por tipo de vehículo para el selector de homologaciones.
// Referencia: categorías de homologarfacil.es (consultado el 10/12/2026). Solo nombres genéricos de reformas;
// los textos son propios. PENDIENTE: que Alejandro confirme que ofrece todas.

const SUSPENSION = ['Muelles y amortiguadores', 'Suplementos de suspensión', 'Suspensión neumática', 'Neumáticos y llantas', 'Separadores de rueda'];
const ESCAPE = ['Escape', 'Colas de escape', 'Catalizador', 'Intercooler', 'Snorkel', 'Cambio de motor'];

export const VEHICULOS = [
  {
    id: 'moto',
    nombre: 'Moto',
    categorias: [
      { nombre: 'Motor y escape', reformas: ['Escape', 'Depósito'] },
      { nombre: 'Alumbrado', reformas: ['Faro delantero', 'Faros antiniebla', 'Intermitentes', 'Piloto trasero', 'Luz de matrícula', 'Catadióptricos', 'Espejos retrovisores'] },
      { nombre: 'Carrocería', reformas: ['Portamatrículas', 'Manillar', 'Carenado', 'Cúpula', 'Guardabarros', 'Maletas y baúl'] },
      { nombre: 'Chasis', reformas: ['Subchasis', 'Estriberas', 'Caballete', 'Sidecar'] },
      { nombre: 'Suspensión, ruedas y frenos', reformas: ['Suspensión', 'Neumáticos', 'Frenos'] },
      { nombre: 'Asiento y mandos', reformas: ['Asiento', 'Puños y mandos'] },
    ],
  },
  {
    id: 'coche',
    nombre: 'Coche',
    categorias: [
      { nombre: 'Carrocería', reformas: ['Parachoques delantero', 'Parachoques trasero', 'Lip o añadido delantero', 'Alerón', 'Taloneras y faldones', 'Aletines', 'Aletas delanteras', 'Capó', 'Tapa de maletero', 'Difusor', 'Rejilla delantera', 'Deflectores', 'Techo solar', 'Baca o portaequipajes', 'Barra antivuelco', 'Placas de matrícula'] },
      { nombre: 'Motor y escape', reformas: ESCAPE },
      { nombre: 'Suspensión y ruedas', reformas: SUSPENSION },
      { nombre: 'Frenos', reformas: ['Discos de freno', 'Sistema de frenos'] },
      { nombre: 'Alumbrado', reformas: ['Faros delanteros', 'Pilotos traseros', 'Faros auxiliares', 'Barras LED y focos'] },
      { nombre: 'Remolque', reformas: ['Bola de remolque', 'Enganche desmontable', 'Portabicicletas de bola'] },
      { nombre: 'Interior', reformas: ['Asientos', 'Volante', 'Pantallas y multimedia', 'Cámara y sensores', 'Selector de marchas'] },
      { nombre: 'Otras', reformas: ['Cambio de clasificación'] },
    ],
  },
  {
    id: 'furgoneta',
    nombre: 'Furgoneta',
    categorias: [
      { nombre: 'Carrocería', reformas: ['Parachoques', 'Estriberas y peldaños laterales', 'Taloneras y faldones', 'Aletines', 'Aletas delanteras', 'Puerta lateral', 'Techo solar', 'Baca o portaequipajes', 'Barra antivuelco', 'Placas de matrícula'] },
      { nombre: 'Exterior', reformas: ['Ventanas', 'Claraboyas', 'Placa solar'] },
      { nombre: 'Motor y escape', reformas: ESCAPE },
      { nombre: 'Suspensión y ruedas', reformas: SUSPENSION },
      { nombre: 'Frenos y alumbrado', reformas: ['Discos de freno', 'Faros delanteros', 'Faros auxiliares'] },
      { nombre: 'Remolque', reformas: ['Bola de remolque'] },
      { nombre: 'Interior', reformas: ['Asientos', 'Cambio de plazas'] },
      { nombre: 'Otras', reformas: ['Cambio de clasificación'] },
    ],
  },
  {
    id: 'camper',
    nombre: 'Camper',
    categorias: [
      { nombre: 'Camperización', reformas: ['Mobiliario interior', 'Aislamiento y panelado', 'Asientos y bancadas', 'Bases giratorias', 'Cambio de plazas', 'Transformación en autocaravana'] },
      { nombre: 'Exterior', reformas: ['Ventanas', 'Claraboyas', 'Techo elevable', 'Placa solar', 'Toldo', 'Escalera de techo', 'Portabicicletas trasero', 'Peldaño eléctrico', 'Estriberas', 'Soporte de rueda de repuesto', 'Depósitos exteriores', 'Tomas exteriores de agua y 230 V', 'Ventilador de techo'] },
      { nombre: 'Instalaciones', reformas: ['Instalación eléctrica 12 V y 230 V', 'Agua y depósitos', 'Cocina y termo a gas', 'Calefacción estacionaria', 'Nevera', 'Aire acondicionado', 'Ducha exterior'] },
      { nombre: 'Chasis y carrocería', reformas: ['Muelles y amortiguadores', 'Suplementos de suspensión', 'Suspensión neumática', 'Neumáticos y llantas', 'Parachoques', 'Baca o portaequipajes', 'Bola de remolque'] },
      { nombre: 'Otras', reformas: ['Cambio de clasificación'] },
    ],
  },
  {
    id: 'camion',
    nombre: 'Camión',
    categorias: [
      { nombre: 'Carrocería', reformas: ['Parachoques', 'Añadidos y faldones', 'Techo solar', 'Baca o portaequipajes'] },
      { nombre: 'Suspensión y ruedas', reformas: SUSPENSION },
      { nombre: 'Frenos y alumbrado', reformas: ['Discos de freno', 'Faros delanteros', 'Faros auxiliares'] },
      { nombre: 'Otras', reformas: ['Cambio de clasificación', 'Limitador de velocidad'] },
    ],
  },
];
