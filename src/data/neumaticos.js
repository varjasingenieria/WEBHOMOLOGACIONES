// Tablas estándar de neumáticos (ETRTO). Criterio orientativo: la decisión final es de la estación ITV.

// Índice de carga → kg por rueda.
export const INDICES_CARGA = {
  60: 250, 61: 257, 62: 265, 63: 272, 64: 280, 65: 290, 66: 300, 67: 307, 68: 315, 69: 325,
  70: 335, 71: 345, 72: 355, 73: 365, 74: 375, 75: 387, 76: 400, 77: 412, 78: 425, 79: 437,
  80: 450, 81: 462, 82: 475, 83: 487, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560, 89: 580,
  90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710, 97: 730, 98: 750, 99: 775,
  100: 800, 101: 825, 102: 850, 103: 875, 104: 900, 105: 925, 106: 950, 107: 975, 108: 1000, 109: 1030,
  110: 1060, 111: 1090, 112: 1120, 113: 1150, 114: 1180, 115: 1215, 116: 1250, 117: 1285, 118: 1320, 119: 1360,
  120: 1400, 121: 1450, 122: 1500, 123: 1550, 124: 1600, 125: 1650, 126: 1700,
};

// Código de velocidad → km/h, ordenados de menor a mayor (la H va entre la U y la V).
export const CODIGOS_VELOCIDAD = [
  ['J', 100], ['K', 110], ['L', 120], ['M', 130], ['N', 140], ['P', 150], ['Q', 160], ['R', 170],
  ['S', 180], ['T', 190], ['U', 200], ['H', 210], ['V', 240], ['W', 270], ['Y', 300],
];

export const TOLERANCIA_DIAMETRO = 3; // %
export const VELOCIDAD_MINIMA_INVIERNO = 'Q';

/** Diámetro exterior en mm: llanta (pulgadas) × 25,4 + 2 × flanco. */
export function diametro({ ancho, perfil, llanta }) {
  return llanta * 25.4 + 2 * ancho * (perfil / 100);
}

export const velocidad = (codigo) => CODIGOS_VELOCIDAD.find(([c]) => c === codigo)?.[1] ?? 0;

/**
 * Compara dos neumáticos con los criterios habituales de la ITV para medidas equivalentes.
 * original y nuevo: { ancho, perfil, llanta, carga, velocidad }.
 * opciones: { invierno: bool (M+S), mmaEje: kg | null }.
 */
export function comparar(original, nuevo, { invierno = false, mmaEje = null } = {}) {
  const dO = diametro(original);
  const dN = diametro(nuevo);
  const difDiametro = ((dN - dO) / dO) * 100;
  const kgO = INDICES_CARGA[original.carga];
  const kgN = INDICES_CARGA[nuevo.carga];
  const vO = velocidad(original.velocidad);
  const vN = velocidad(nuevo.velocidad);
  const vMinInvierno = velocidad(VELOCIDAD_MINIMA_INVIERNO);

  const checks = [];
  checks.push({
    id: 'diametro',
    ok: Math.abs(difDiametro) <= TOLERANCIA_DIAMETRO,
    t: 'Diámetro exterior',
    d: `${difDiametro >= 0 ? '+' : ''}${difDiametro.toFixed(2).replace('.', ',')} % (máximo ±${TOLERANCIA_DIAMETRO} %)`,
  });
  checks.push({
    id: 'carga',
    ok: kgN >= kgO,
    t: 'Índice de carga',
    d: `${nuevo.carga} (${kgN} kg) frente a ${original.carga} (${kgO} kg): tiene que ser igual o superior`,
  });
  let okVel = vN >= vO;
  let dVel = `${nuevo.velocidad} (${vN} km/h) frente a ${original.velocidad} (${vO} km/h): tiene que ser igual o superior`;
  if (!okVel && invierno) {
    okVel = vN >= vMinInvierno;
    dVel = okVel
      ? `${nuevo.velocidad} (${vN} km/h): inferior al original, admitido por ser neumático de invierno M+S (mínimo ${VELOCIDAD_MINIMA_INVIERNO}). Tiene que llevar una etiqueta con esa velocidad máxima a la vista del conductor.`
      : `${nuevo.velocidad} (${vN} km/h): incluso en neumáticos de invierno M+S el mínimo es ${VELOCIDAD_MINIMA_INVIERNO} (${vMinInvierno} km/h)`;
  }
  checks.push({ id: 'velocidad', ok: okVel, t: 'Código de velocidad', d: dVel });
  if (mmaEje) {
    const capacidad = kgN * 2;
    checks.push({
      id: 'eje',
      ok: capacidad >= mmaEje,
      t: 'Carga por eje',
      d: `2 × ${kgN} kg = ${capacidad} kg frente a ${mmaEje} kg de masa máxima en el eje`,
    });
  }
  return {
    dO, dN, difDiametro, checks,
    valido: checks.every((c) => c.ok),
    // Velocidad real cuando el velocímetro (calibrado con la medida original) marca 100 km/h.
    velocidadReal: (100 * dN) / dO,
  };
}

/** Medidas comerciales habituales con diámetro dentro de la tolerancia. */
export function equivalentes(original, max = 24) {
  const dO = diametro(original);
  // Solo medidas realistas: llanta de una pulgada menos a dos más y ancho ±30 mm.
  const perfiles = [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85];
  const res = [];
  for (let llanta = original.llanta - 1; llanta <= original.llanta + 2; llanta += 1) {
    for (let ancho = original.ancho - 30; ancho <= original.ancho + 30; ancho += 10) {
      for (const perfil of perfiles) {
        const d = diametro({ ancho, perfil, llanta });
        const dif = ((d - dO) / dO) * 100;
        if (Math.abs(dif) <= TOLERANCIA_DIAMETRO) res.push({ ancho, perfil, llanta, d, dif });
      }
    }
  }
  return res
    .filter((m) => !(m.ancho === original.ancho && m.perfil === original.perfil && m.llanta === original.llanta))
    .sort((a, b) => Math.abs(a.dif) - Math.abs(b.dif))
    .slice(0, max)
    .sort((a, b) => a.llanta - b.llanta || a.ancho - b.ancho);
}
