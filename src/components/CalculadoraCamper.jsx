import { useMemo, useState } from 'react';
import { Plus, Trash2, Battery, Zap, Lightbulb } from 'lucide-react';
import { waLink } from '../data/negocio';
import IconoWhatsApp from './IconoWhatsApp';

// Valores típicos y orientativos: cada usuario pone los de sus equipos.
// Las horas de la nevera de compresor son horas de funcionamiento real del compresor (arranca y para).
const PLANTILLAS = [
  { nombre: 'Nevera de compresor', w: 45, v: '12', h: 8, uds: 1 },
  { nombre: 'Luces LED', w: 5, v: '12', h: 4, uds: 4 },
  { nombre: 'Bomba de agua', w: 50, v: '12', h: 0.3, uds: 1 },
  { nombre: 'Cargador de móvil (USB)', w: 15, v: '12', h: 2, uds: 2 },
  { nombre: 'Ventilador / extractor de techo', w: 30, v: '12', h: 3, uds: 1 },
  { nombre: 'Calefacción estacionaria (diésel)', w: 25, v: '12', h: 6, uds: 1 },
  { nombre: 'Router 4G / 5G', w: 10, v: '12', h: 6, uds: 1 },
  { nombre: 'Portátil', w: 65, v: '230', h: 3, uds: 1 },
  { nombre: 'Placa de inducción', w: 2000, v: '230', h: 0.5, uds: 1 },
  { nombre: 'Cafetera', w: 1000, v: '230', h: 0.1, uds: 1 },
  { nombre: 'Secador de pelo', w: 1200, v: '230', h: 0.1, uds: 1 },
];
const INICIALES = ['Nevera de compresor', 'Luces LED', 'Bomba de agua', 'Cargador de móvil (USB)', 'Ventilador / extractor de techo'];

const BATERIAS = [
  { id: 'litio', t: 'Litio (LiFePO4)', dod: 0.8 },
  { id: 'agm', t: 'AGM / gel', dod: 0.5 },
];

let siguienteId = 0;
const nuevoEquipo = (p) => ({ id: ++siguienteId, ...p });
const num = (v, dec = 0) => v.toLocaleString('es-ES', { maximumFractionDigits: dec, minimumFractionDigits: dec });

export default function CalculadoraCamper() {
  const [equipos, setEquipos] = useState(() => PLANTILLAS.filter((p) => INICIALES.includes(p.nombre)).map(nuevoEquipo));
  const [tension, setTension] = useState(12);
  const [bateria, setBateria] = useState('litio');
  const [dias, setDias] = useState(2);
  const [rendimiento, setRendimiento] = useState(0.88);

  const cambiar = (id, k, v) => setEquipos((es) => es.map((e) => (e.id === id ? { ...e, [k]: v } : e)));
  const quitar = (id) => setEquipos((es) => es.filter((e) => e.id !== id));
  const anadir = (p) => setEquipos((es) => [...es, nuevoEquipo(p)]);

  const r = useMemo(() => {
    const wh = (e) => (Number(e.w) || 0) * (Number(e.h) || 0) * (Number(e.uds) || 0);
    const wh12 = equipos.filter((e) => e.v === '12').reduce((s, e) => s + wh(e), 0);
    const wh230 = equipos.filter((e) => e.v === '230').reduce((s, e) => s + wh(e), 0);
    const real = wh12 + wh230 / rendimiento;
    const ahDia = real / tension;
    const dod = BATERIAS.find((b) => b.id === bateria).dod;
    const ah = (ahDia * dias) / dod;
    const pico230 = Math.max(0, ...equipos.filter((e) => e.v === '230').map((e) => Number(e.w) || 0));
    return { wh, wh12, wh230, real, ahDia, ah, pico230 };
  }, [equipos, tension, bateria, dias, rendimiento]);

  const disponibles = PLANTILLAS.filter((p) => !equipos.some((e) => e.nombre === p.nombre));

  return (
    <div className="calc">
      <div className="camper__tabla">
        <div className="camper__fila camper__fila--cabecera" aria-hidden="true">
          <span>Equipo</span>
          <span>Potencia (W)</span>
          <span>Tensión</span>
          <span>Horas/día</span>
          <span>Uds.</span>
          <span>Wh/día</span>
          <span />
        </div>
        {equipos.map((e) => (
          <div key={e.id} className="camper__fila">
            <label className="camper__celda">
              <span className="camper__etq">Equipo</span>
              <input value={e.nombre} onChange={(ev) => cambiar(e.id, 'nombre', ev.target.value)} />
            </label>
            <label className="camper__celda">
              <span className="camper__etq">Potencia (W)</span>
              <input type="number" inputMode="decimal" min="0" value={e.w} onChange={(ev) => cambiar(e.id, 'w', ev.target.value)} />
            </label>
            <label className="camper__celda">
              <span className="camper__etq">Tensión</span>
              <select value={e.v} onChange={(ev) => cambiar(e.id, 'v', ev.target.value)}>
                <option value="12">12 V</option>
                <option value="230">230 V</option>
              </select>
            </label>
            <label className="camper__celda">
              <span className="camper__etq">Horas/día</span>
              <input type="number" inputMode="decimal" min="0" max="24" step="0.1" value={e.h} onChange={(ev) => cambiar(e.id, 'h', ev.target.value)} />
            </label>
            <label className="camper__celda">
              <span className="camper__etq">Uds.</span>
              <input type="number" inputMode="numeric" min="0" value={e.uds} onChange={(ev) => cambiar(e.id, 'uds', ev.target.value)} />
            </label>
            <output className="camper__wh" aria-label={`Consumo de ${e.nombre}`}>{num(r.wh(e))} <small>Wh/día</small></output>
            <button type="button" className="camper__quitar" aria-label={`Quitar ${e.nombre}`} onClick={() => quitar(e.id)}>
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div className="camper__anadir">
        <span>Añadir:</span>
        {disponibles.map((p) => (
          <button key={p.nombre} type="button" className="chip" onClick={() => anadir(p)}>
            <Plus size={14} aria-hidden="true" /> {p.nombre}
          </button>
        ))}
        <button type="button" className="chip chip--vacio" onClick={() => anadir({ nombre: 'Otro equipo', w: 10, v: '12', h: 1, uds: 1 })}>
          <Plus size={14} aria-hidden="true" /> Otro equipo
        </button>
      </div>

      <div className="camper__totales" role="status" aria-live="polite">
        <div><span>Equipos de 12 V</span><strong>{num(r.wh12)} Wh/día</strong></div>
        <div><span>Equipos de 230 V</span><strong>{num(r.wh230)} Wh/día</strong></div>
        <div className="destacado"><span>Total</span><strong>{num(r.wh12 + r.wh230)} Wh/día</strong></div>
      </div>

      <h3 className="calc__subtitulo"><Battery size={22} aria-hidden="true" /> ¿Qué batería necesitas?</h3>
      <div className="camper__bateria">
        <label className="calc__campo">
          <span>Tensión de la instalación</span>
          <select value={tension} onChange={(e) => setTension(Number(e.target.value))}>
            <option value={12}>12 V</option>
            <option value={24}>24 V</option>
          </select>
        </label>
        <label className="calc__campo">
          <span>Tipo de batería</span>
          <select value={bateria} onChange={(e) => setBateria(e.target.value)}>
            {BATERIAS.map((b) => <option key={b.id} value={b.id}>{b.t} · descarga útil {b.dod * 100} %</option>)}
          </select>
        </label>
        <label className="calc__campo">
          <span>Días de autonomía sin cargar</span>
          <input type="number" inputMode="numeric" min="1" max="10" value={dias} onChange={(e) => setDias(Math.max(1, Number(e.target.value) || 1))} />
        </label>
        <label className="calc__campo">
          <span>Rendimiento del inversor</span>
          <select value={rendimiento} onChange={(e) => setRendimiento(Number(e.target.value))}>
            <option value={0.85}>85 %</option>
            <option value={0.88}>88 %</option>
            <option value={0.9}>90 %</option>
            <option value={0.95}>95 %</option>
          </select>
        </label>
      </div>

      <div className="camper__resultado">
        <div>
          <span>Consumo real (con pérdidas del inversor)</span>
          <strong>{num(r.real)} Wh/día</strong>
        </div>
        <div>
          <span>Consumo diario a {tension} V</span>
          <strong>{num(r.ahDia, 1)} Ah/día</strong>
        </div>
        <div className="destacado">
          <span>Batería recomendada</span>
          <strong>{num(Math.ceil(r.ah))} Ah a {tension} V</strong>
        </div>
      </div>
      {r.pico230 > 0 && (
        <p className="calc__nota">
          <Zap size={16} aria-hidden="true" /> El inversor tiene que aguantar la suma de los equipos de 230 V que uses a la vez.
          El más potente de tu lista consume {num(r.pico230)} W.
        </p>
      )}

      <div className="calc__consejos">
        <h4><Lightbulb size={18} aria-hidden="true" /> Para afinar el cálculo</h4>
        <ul>
          <li>Pon la potencia que indica la etiqueta de cada equipo y las horas que lo usas de verdad.</li>
          <li>La nevera de compresor no funciona todo el día: el compresor arranca y para. De media suele consumir entre un 30 y un 40 % de su potencia máxima.</li>
          <li>Un inversor encendido sin nada conectado también consume, normalmente entre 5 y 25 W. Apágalo cuando no lo uses.</li>
          <li>La batería de litio admite descargas más profundas que la AGM, por eso con la misma capacidad te da más energía útil.</li>
        </ul>
      </div>

      <div className="calc__cta">
        <p>¿Vas a camperizar tu furgoneta? Escríbeme y te digo qué reformas hay que homologar.</p>
        <a className="boton boton--whatsapp" href={waLink('Hola Alejandro, quiero homologar la camperización de mi furgoneta.')} target="_blank" rel="noopener">
          <IconoWhatsApp size={20} /> Consultar por WhatsApp
        </a>
      </div>
    </div>
  );
}
