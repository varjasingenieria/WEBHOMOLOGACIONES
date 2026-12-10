// Esquemas laterales (placeholders SVG limpios). El frontal del vehículo mira a la derecha.
// Cada pieza homologable es un <g data-pieza="..."> que la sección interactiva anima y resalta.

const Rueda = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} className="neumatico" />
    <circle cx={cx} cy={cy} r={r * 0.55} className="llanta" />
    <circle cx={cx} cy={cy} r={r * 0.12} className="buje" />
  </g>
);

const Muelle = ({ x, y1, y2, ancho = 12, vueltas = 6 }) => {
  const paso = (y2 - y1) / (vueltas * 2);
  let d = `M${x} ${y1}`;
  for (let i = 1; i <= vueltas * 2; i++) d += ` L${x + (i % 2 ? ancho : -ancho)} ${y1 + paso * i}`;
  d += ` L${x} ${y2}`;
  return <path d={d} className="muelle" />;
};

const Bola = ({ x, y }) => (
  <>
    <path d={`M${x + 22} ${y + 10} H${x} V${y}`} className="barra" />
    <circle cx={x} cy={y - 6} r="6" />
  </>
);

function Turismo() {
  return (
    <>
      <g className="base">
        <path d="M48 205 V178 Q50 158 88 152 L180 142 L238 100 Q252 90 276 90 H410 Q432 90 450 104 L498 142 L566 150 Q592 154 594 180 V205 H520 A40 40 0 0 0 440 205 H200 A40 40 0 0 0 120 205 Z" className="carroceria" />
        <path d="M196 140 L244 104 Q254 98 272 98 H322 V140 Z" className="cristal" />
        <path d="M332 98 H404 Q424 98 438 110 L466 140 H332 Z" className="cristal" />
        <path d="M327 98 V200" className="linea" />
      </g>
      <g className="pieza" data-pieza="ruedas">
        <Rueda cx={160} cy={205} r={32} />
        <Rueda cx={480} cy={205} r={32} />
      </g>
      <g className="pieza" data-pieza="luces">
        <rect x="572" y="160" width="18" height="10" rx="3" />
        <rect x="50" y="164" width="12" height="13" rx="3" />
      </g>
      <g className="pieza" data-pieza="enganche"><Bola x={26} y={186} /></g>
    </>
  );
}

function Todoterreno() {
  return (
    <>
      <g className="base">
        <path d="M44 200 V140 Q46 124 64 120 L110 116 L150 66 Q156 58 170 58 H470 Q486 58 494 70 L520 116 L572 124 Q596 128 598 150 V200 H530 A46 46 0 0 0 438 200 H206 A46 46 0 0 0 114 200 Z" className="carroceria" />
        <path d="M122 112 L156 70 H262 V112 Z" className="cristal" />
        <path d="M274 70 H386 V112 H274 Z" className="cristal" />
        <path d="M398 70 H466 Q478 70 484 80 L502 112 H398 Z" className="cristal" />
        <path d="M392 66 V196" className="linea" />
      </g>
      <g className="pieza" data-pieza="suspension">
        <Muelle x={160} y1={118} y2={160} />
        <Muelle x={484} y1={118} y2={160} />
      </g>
      <g className="pieza" data-pieza="ruedas">
        <Rueda cx={160} cy={200} r={38} />
        <Rueda cx={484} cy={200} r={38} />
      </g>
      <g className="pieza" data-pieza="estriberas"><rect x="214" y="208" width="216" height="10" rx="3" /></g>
      <g className="pieza" data-pieza="defensa">
        <path d="M598 132 H618 V196 H598 M618 152 H606 M618 176 H606" className="barra" />
      </g>
      <g className="pieza" data-pieza="luces">
        <rect x="582" y="134" width="14" height="10" rx="3" />
        <rect x="46" y="134" width="10" height="16" rx="3" />
      </g>
      <g className="pieza" data-pieza="enganche"><Bola x={22} y={182} /></g>
    </>
  );
}

function Furgoneta() {
  return (
    <>
      <g className="base">
        <path d="M40 205 V70 Q40 52 60 52 H430 Q452 52 466 66 L520 120 L574 132 Q598 138 598 162 V205 H536 A42 42 0 0 0 452 205 H172 A42 42 0 0 0 88 205 Z" className="carroceria" />
        <path d="M60 72 H200 V118 H60 Z" className="cristal" />
        <path d="M440 70 Q452 70 462 80 L500 120 H440 Z" className="cristal" />
        <path d="M420 58 V200 M216 58 V200" className="linea" />
      </g>
      <g className="pieza" data-pieza="interior">
        <path d="M64 136 H206 V150 H64 Z" className="discontinua" />
        <path d="M60 150 H210 V178 H60 Z" className="discontinua" />
        <path d="M232 104 H300 V178 H232 Z M244 104 V96 H262" className="discontinua" />
      </g>
      <g className="pieza" data-pieza="plazas">
        <path d="M330 176 V120 Q330 112 338 112 H344 Q350 112 350 120 V154 H380 V176 Z" />
        <path d="M372 176 V120 Q372 112 380 112 H386 Q392 112 392 120 V154 H410" />
      </g>
      <g className="pieza" data-pieza="ruedas">
        <Rueda cx={130} cy={205} r={34} />
        <Rueda cx={494} cy={205} r={34} />
      </g>
      <g className="pieza" data-pieza="estriberas"><rect x="220" y="210" width="210" height="9" rx="3" /></g>
      <g className="pieza" data-pieza="luces">
        <rect x="580" y="148" width="16" height="10" rx="3" />
        <rect x="42" y="150" width="10" height="18" rx="3" />
      </g>
      <g className="pieza" data-pieza="enganche"><Bola x={18} y={190} /></g>
    </>
  );
}

function Moto() {
  return (
    <g transform="translate(0 -18)">
      <g className="base">
        <path d="M160 205 L262 142 H380 L420 120" className="linea gruesa" />
        <path d="M300 122 Q332 98 382 108 L394 140 H300 Z" className="carroceria" />
        <path d="M206 130 Q244 116 300 124 V138 H220 Z" className="carroceria" />
        <rect x="292" y="150" width="70" height="42" rx="8" className="carroceria" />
        <path d="M300 196 H206 L182 186" className="linea gruesa" />
        <path d="M418 104 L440 88" className="linea gruesa" />
      </g>
      <g className="pieza" data-pieza="suspension">
        <path d="M470 205 L420 104" className="barra" />
        <Muelle x={238} y1={136} y2={176} ancho={8} vueltas={5} />
      </g>
      <g className="pieza" data-pieza="ruedas">
        <Rueda cx={160} cy={205} r={52} />
        <Rueda cx={470} cy={205} r={52} />
      </g>
      <g className="pieza" data-pieza="luces">
        <circle cx="444" cy="118" r="10" />
        <rect x="192" y="120" width="14" height="9" rx="3" />
      </g>
    </g>
  );
}

const ESQUEMAS = { turismo: Turismo, todoterreno: Todoterreno, furgoneta: Furgoneta, moto: Moto };

export default function EsquemaVehiculo({ tipo }) {
  const Esquema = ESQUEMAS[tipo];
  return (
    <svg viewBox="-30 -50 700 330" className="esquema" role="img" aria-label={`Esquema lateral: ${tipo}`}>
      <line x1="-30" y1="239" x2="670" y2="239" className="suelo" />
      <Esquema />
    </svg>
  );
}
