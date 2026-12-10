// Siluetas laterales rellenas (provisionales). El color sale de `color` (currentColor) y los huecos
// (cristales, interior de las ruedas) de la variable CSS --hueco, así cambian al pasar el cursor.

const Rueda = ({ cx, cy, r }) => (
  <>
    <circle cx={cx} cy={cy} r={r} />
    <circle cx={cx} cy={cy} r={r * 0.5} className="hueco" />
    <circle cx={cx} cy={cy} r={r * 0.14} />
  </>
);

function Coche() {
  return (
    <>
      <path d="M48 205 V178 Q50 158 88 152 L180 142 L238 100 Q252 90 276 90 H410 Q432 90 450 104 L498 142 L566 150 Q592 154 594 180 V205 H520 A40 40 0 0 0 440 205 H200 A40 40 0 0 0 120 205 Z" />
      <path d="M200 138 L246 106 Q255 100 272 100 H320 V138 Z M334 100 H402 Q420 100 434 112 L460 138 H334 Z" className="hueco" />
      <Rueda cx={160} cy={205} r={32} />
      <Rueda cx={480} cy={205} r={32} />
    </>
  );
}

function Furgoneta({ camper = false }) {
  return (
    <>
      {camper && <path d="M70 56 L96 26 Q100 22 108 22 H352 Q360 22 364 26 L390 56 Z" />}
      <path d="M40 205 V70 Q40 52 60 52 H430 Q452 52 466 66 L520 120 L574 132 Q598 138 598 162 V205 H536 A42 42 0 0 0 452 205 H172 A42 42 0 0 0 88 205 Z" />
      <path d="M444 72 Q454 72 462 80 L498 118 H444 Z" className="hueco" />
      {camper ? (
        <>
          <path d="M64 76 H170 V116 H64 Z M260 76 H330 V108 H260 Z" className="hueco" />
          <path d="M84 34 H140 V48 H84 Z" className="hueco" />
          <rect x="60" y="60" width="300" height="7" rx="3" className="hueco" />
        </>
      ) : (
        <path d="M216 70 V200 M420 62 V200" className="linea-hueco" />
      )}
      <Rueda cx={130} cy={205} r={34} />
      <Rueda cx={494} cy={205} r={34} />
    </>
  );
}

function Camion() {
  return (
    <>
      <path d="M24 196 V48 Q24 40 32 40 H436 Q444 40 444 48 V196 Z" />
      <path d="M452 200 V86 Q452 70 468 70 H546 Q566 70 578 92 L606 150 Q614 164 614 178 V200 Z" />
      <path d="M470 86 H540 Q554 86 562 100 L582 138 H470 Z" className="hueco" />
      <rect x="24" y="196" width="590" height="14" rx="4" />
      <Rueda cx={100} cy={212} r={28} />
      <Rueda cx={166} cy={212} r={28} />
      <Rueda cx={540} cy={212} r={28} />
    </>
  );
}

function Moto() {
  return (
    <g transform="translate(0 -18)">
      <g className="trazo">
        <circle cx="160" cy="205" r="48" />
        <circle cx="470" cy="205" r="48" />
        <path d="M160 205 L262 142 H380 L420 120 M470 205 L420 104 L444 88 M300 196 H206 L182 186" />
      </g>
      <circle cx="160" cy="205" r="9" />
      <circle cx="470" cy="205" r="9" />
      <path d="M300 122 Q332 98 382 108 L394 140 H300 Z M206 130 Q244 116 300 124 V138 H220 Z" />
      <rect x="292" y="150" width="70" height="42" rx="8" />
      <circle cx="440" cy="118" r="12" />
    </g>
  );
}

const SILUETAS = {
  moto: Moto,
  coche: Coche,
  furgoneta: () => <Furgoneta />,
  camper: () => <Furgoneta camper />,
  camion: Camion,
};

export default function SiluetaVehiculo({ tipo }) {
  const Silueta = SILUETAS[tipo];
  return (
    <svg viewBox="0 10 640 245" className="silueta" aria-hidden="true">
      <Silueta />
    </svg>
  );
}
