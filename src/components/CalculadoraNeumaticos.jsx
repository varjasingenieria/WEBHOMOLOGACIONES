import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, Gauge, ArrowRight } from 'lucide-react';
import {
  INDICES_CARGA, CODIGOS_VELOCIDAD, TOLERANCIA_DIAMETRO, comparar, diametro, equivalentes,
} from '../data/neumaticos';
import { waLink } from '../data/negocio';
import IconoWhatsApp from './IconoWhatsApp';

const rango = (desde, hasta, paso = 1) => {
  const r = [];
  for (let v = desde; v <= hasta; v += paso) r.push(v);
  return r;
};
const ANCHOS = rango(135, 355, 10);
const PERFILES = rango(25, 85, 5);
const LLANTAS = rango(12, 24);
const CARGAS = Object.keys(INDICES_CARGA).map(Number);

const medida = (n) => `${n.ancho}/${n.perfil} R${n.llanta}`;
const completo = (n) => `${medida(n)} ${n.carga}${n.velocidad}`;
const mm = (v) => `${v.toFixed(1).replace('.', ',')} mm`;

function Neumatico({ titulo, valor, onChange, id }) {
  const campo = (k, opciones, etiqueta, formato = (o) => o) => (
    <label className="calc__campo">
      <span>{etiqueta}</span>
      <select
        value={valor[k]}
        onChange={(e) => onChange({ ...valor, [k]: k === 'velocidad' ? e.target.value : Number(e.target.value) })}
      >
        {opciones.map((o) => {
          const v = Array.isArray(o) ? o[0] : o;
          return <option key={v} value={v}>{formato(o)}</option>;
        })}
      </select>
    </label>
  );
  return (
    <fieldset className="calc__neumatico" aria-labelledby={`${id}-t`}>
      <legend id={`${id}-t`}>{titulo}</legend>
      <p className="calc__medida">{completo(valor)}</p>
      <div className="calc__campos">
        {campo('ancho', ANCHOS, 'Ancho (mm)')}
        {campo('perfil', PERFILES, 'Perfil (%)')}
        {campo('llanta', LLANTAS, 'Llanta (pulgadas)', (o) => `R${o}`)}
        {campo('carga', CARGAS, 'Índice de carga', (o) => `${o} · ${INDICES_CARGA[o]} kg`)}
        {campo('velocidad', CODIGOS_VELOCIDAD, 'Código de velocidad', ([c, v]) => `${c} · ${v} km/h`)}
      </div>
      <p className="calc__dato">Diámetro exterior: <strong>{mm(diametro(valor))}</strong></p>
    </fieldset>
  );
}

export default function CalculadoraNeumaticos() {
  const [original, setOriginal] = useState({ ancho: 205, perfil: 55, llanta: 16, carga: 91, velocidad: 'V' });
  const [nuevo, setNuevo] = useState({ ancho: 225, perfil: 45, llanta: 17, carga: 94, velocidad: 'W' });
  const [invierno, setInvierno] = useState(false);
  const [mmaEje, setMmaEje] = useState('');

  const r = useMemo(
    () => comparar(original, nuevo, { invierno, mmaEje: Number(mmaEje) > 0 ? Number(mmaEje) : null }),
    [original, nuevo, invierno, mmaEje],
  );
  const lista = useMemo(() => equivalentes(original), [original]);
  const mensaje = `Hola Alejandro, quiero montar ${completo(nuevo)} en lugar de ${completo(original)}. ¿Me ayudas con la homologación?`;

  return (
    <div className="calc">
      <div className="calc__entrada">
        <Neumatico id="neu-original" titulo="Neumático original (el de tu ficha técnica)" valor={original} onChange={setOriginal} />
        <Neumatico id="neu-nuevo" titulo="Neumático que quieres montar" valor={nuevo} onChange={setNuevo} />
      </div>

      <div className="calc__opciones">
        <label className="calc__check">
          <input type="checkbox" checked={invierno} onChange={(e) => setInvierno(e.target.checked)} />
          <span>Es un neumático de invierno (M+S)</span>
        </label>
        <label className="calc__campo calc__campo--linea">
          <span>
            Masa máxima del eje más cargado (kg), opcional
            <small>Casillas F.7.1 y F.7.2 de la ficha técnica.</small>
          </span>
          <input type="number" inputMode="numeric" min="0" step="10" placeholder="Ej.: 1100" value={mmaEje} onChange={(e) => setMmaEje(e.target.value)} />
        </label>
      </div>

      <div className={`calc__veredicto ${r.valido ? 'calc__veredicto--ok' : 'calc__veredicto--no'}`} role="status" aria-live="polite">
        {r.valido ? <CheckCircle2 size={30} aria-hidden="true" /> : <XCircle size={30} aria-hidden="true" />}
        <div>
          <p className="calc__veredicto-t">
            {r.valido ? 'Cumple los criterios de equivalencia' : 'No cumple los criterios de equivalencia'}
          </p>
          <p>
            {r.valido
              ? `${completo(nuevo)} es equivalente a ${completo(original)} según los criterios habituales de la ITV.`
              : 'Con esta medida, el cambio de neumáticos probablemente sea una reforma que hay que homologar.'}
          </p>
        </div>
      </div>

      <ul className="calc__checks">
        {r.checks.map((c) => (
          <li key={c.id} className={c.ok ? 'ok' : 'no'}>
            {c.ok ? <CheckCircle2 size={20} aria-hidden="true" /> : <XCircle size={20} aria-hidden="true" />}
            <span><strong>{c.t}:</strong> {c.d}</span>
          </li>
        ))}
      </ul>

      <div className="calc__velocimetro">
        <Gauge size={28} aria-hidden="true" />
        <p>
          Cuando el velocímetro marque <strong>100 km/h</strong>, irás a{' '}
          <strong>{r.velocidadReal.toFixed(1).replace('.', ',')} km/h</strong> reales
          {' '}({mm(r.dO)} frente a {mm(r.dN)} de diámetro).
        </p>
      </div>

      {!r.valido && (
        <div className="calc__cta">
          <p>¿Quieres montarlos igualmente? Escríbeme y te digo qué hace falta para homologarlos.</p>
          <a className="boton boton--whatsapp" href={waLink(mensaje)} target="_blank" rel="noopener">
            <IconoWhatsApp size={20} /> Consultar por WhatsApp
          </a>
        </div>
      )}

      <details className="calc__equivalentes">
        <summary>Medidas con diámetro equivalente a {medida(original)}</summary>
        <p>
          Dentro del ±{TOLERANCIA_DIAMETRO} % de diámetro. Pulsa una para compararla. Revisa también el índice de carga,
          el código de velocidad y que la llanta sea adecuada para ese ancho.
        </p>
        <ul>
          {lista.map((m) => (
            <li key={medida(m)}>
              <button type="button" onClick={() => setNuevo({ ...nuevo, ancho: m.ancho, perfil: m.perfil, llanta: m.llanta })}>
                <span>{medida(m)}</span>
                <small>{m.dif >= 0 ? '+' : ''}{m.dif.toFixed(2).replace('.', ',')} %</small>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
