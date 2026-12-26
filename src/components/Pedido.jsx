import { Fragment, useEffect, useRef, useState } from 'react';
import { Mail, Upload, Clock, CheckCircle2, Copy, CalendarClock, ArrowRight, ArrowLeft, FileText, Wrench } from 'lucide-react';
import { NEGOCIO, waLink } from '../data/negocio';
import { enviarPedido } from '../lib/enviarPedido';
import Pendiente from './Pendiente';
import IconoWhatsApp from './IconoWhatsApp';

// Receptor de pedidos: Google Apps Script pegado en la hoja «Encargos online - registro» de Google Drive.
// Guarda cada pedido en una fila y sus fotos en una subcarpeta de «Encargos online». Instalación: apps-script/LEEME.md
// Mientras sea null, el formulario no envía nada y avisa de que se use WhatsApp o email.
const ENDPOINT_PEDIDO = null;

const PAISES = [
  'Alemania', 'Austria', 'Bélgica', 'Bulgaria', 'Chequia', 'Chipre', 'Croacia', 'Dinamarca', 'Eslovaquia',
  'Eslovenia', 'Estonia', 'Finlandia', 'Francia', 'Grecia', 'Hungría', 'Irlanda', 'Italia', 'Letonia',
  'Lituania', 'Luxemburgo', 'Malta', 'Países Bajos', 'Polonia', 'Portugal', 'Rumanía', 'Suecia', 'Otro',
];

const PASOS = ['Servicio y vehículo', 'Documentación', 'Tus datos', 'Resumen'];

function Archivo({ nombre, titulo, ayuda, requerido = false }) {
  const [n, setN] = useState(0);
  return (
    <label className="archivo">
      <Upload size={20} aria-hidden="true" />
      <span className="archivo__texto">
        <strong>{titulo}</strong>{requerido && <em className="archivo__nec">Necesario</em>}
        <small>{ayuda}</small>
      </span>
      <span className="archivo__estado">{n ? `${n} archivo${n > 1 ? 's' : ''}` : 'Elegir'}</span>
      <input
        type="file"
        name={nombre}
        multiple
        accept="image/*,.pdf"
        onChange={(e) => setN(e.target.files.length)}
      />
    </label>
  );
}

export default function Pedido() {
  const [paso, setPaso] = useState(0);
  const [servicio, setServicio] = useState('ficha');
  const [enganche, setEnganche] = useState('no');
  const [ruedasIguales, setRuedasIguales] = useState('si');
  const [resumen, setResumen] = useState({});
  const [aviso, setAviso] = useState('');
  const [prefill, setPrefill] = useState(null);
  const form = useRef(null);
  const [urgente, setUrgente] = useState(false);
  const ficha = servicio === 'ficha';
  const duplicado = servicio === 'duplicado';
  const conFicha = ficha || duplicado; // ficha reducida o duplicado: los únicos con servicio urgente
  // La urgencia viaja dentro de «servicio»: la hoja de Google tiene columnas fijas.
  const valorServicio = (nombre) => (urgente ? `${nombre} · URGENTE 2 h` : nombre);

  // El selector de reformas puede rellenar el pedido con el vehículo y las reformas marcadas.
  useEffect(() => {
    const alRecibir = (e) => {
      setServicio('reforma');
      setPaso(0);
      setPrefill({ ...e.detail, n: Date.now() });
    };
    // Botones de las tarjetas de precio.
    const alElegir = (e) => {
      setServicio(e.detail);
      setPaso(0);
    };
    window.addEventListener('prefill-reforma', alRecibir);
    window.addEventListener('elegir-servicio', alElegir);
    return () => {
      window.removeEventListener('prefill-reforma', alRecibir);
      window.removeEventListener('elegir-servicio', alElegir);
    };
  }, []);

  const pasoValido = () => {
    const actual = form.current.querySelector(`fieldset[data-paso="${paso}"]`);
    const invalido = [...actual.elements].find((el) => el.willValidate && !el.checkValidity());
    if (invalido) {
      invalido.reportValidity();
      return false;
    }
    return true;
  };

  const ir = (destino) => {
    if (destino > paso && !pasoValido()) return;
    if (destino === 3) setResumen(Object.fromEntries(new FormData(form.current)));
    setPaso(destino);
    form.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const [estado, setEstado] = useState('editando'); // editando · enviando · enviado · error
  const [numero, setNumero] = useState('');

  const enviar = async (e) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!ENDPOINT_PEDIDO) {
      setAviso('El formulario todavía no está conectado. Mientras tanto, envíame la documentación por WhatsApp o email.');
      return;
    }
    setEstado('enviando');
    try {
      const r = await enviarPedido(ENDPOINT_PEDIDO, form.current, setAviso);
      setNumero(r.numero);
      setEstado('enviado');
      setAviso('');
      form.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      setEstado('error');
      setAviso(`No se ha podido enviar el pedido (${err.message}). Inténtalo de nuevo o mándamelo por WhatsApp.`);
    }
  };

  return (
    <section id="pedir" className="seccion seccion--primario">
      <div className="contenedor pedido">
        <div className="pedido__info">
          <p className="antetitulo antetitulo--claro">Pedido</p>
          <h2>Pide tu ficha reducida o el <em>presupuesto</em> de tu reforma</h2>
          <p>Rellena el formulario en unos minutos y sube las fotos. Si lo prefieres, mándalo todo por WhatsApp.</p>
          <ul className="pedido__plazos">
            <li><Clock size={18} aria-hidden="true" /> <span><strong>Ficha reducida:</strong> te respondo en menos de 12 h.</span></li>
            <li><CalendarClock size={18} aria-hidden="true" /> <span><strong>Reformas:</strong> plazo de 10 a 12 días, según el laboratorio.</span></li>
          </ul>
          <ul className="pedido__canales">
            <li><a href={waLink()} target="_blank" rel="noopener"><IconoWhatsApp size={24} /> WhatsApp · {NEGOCIO.telefono}</a></li>
            <li><a href={`mailto:${NEGOCIO.email}`}><Mail aria-hidden="true" /> {NEGOCIO.email}</a></li>
          </ul>
        </div>

        {estado === 'enviado' && (
          <div className="formulario formulario--hecho" role="status">
            <CheckCircle2 size={44} aria-hidden="true" />
            <h3>Pedido recibido</h3>
            <p>Tu número de encargo es <strong>{numero}</strong>.</p>
            <p>
              {!conFicha
                ? 'Reviso lo que me has enviado y te escribo con el presupuesto.'
                : urgente
                  ? 'Reviso la documentación y te escribo con el importe y los datos para la transferencia. Las 2 horas cuentan desde que tengo la documentación completa y el pago.'
                  : 'Reviso la documentación y te respondo en menos de 12 horas con el importe y los datos para la transferencia.'}
            </p>
            {conFicha && urgente && <p><Pendiente>horario del servicio urgente</Pendiente></p>}
            <a className="boton boton--whatsapp" href={waLink(`Hola Alejandro, acabo de enviar el pedido ${numero} por la web.`)} target="_blank" rel="noopener">
              <IconoWhatsApp size={20} /> Avisar por WhatsApp
            </a>
          </div>
        )}
        <form className="formulario" ref={form} onSubmit={enviar} hidden={estado === 'enviado'}>
          {/* Campo trampa para robots: oculto a las personas. */}
          <input type="text" name="web_url" tabIndex={-1} autoComplete="off" className="trampa" aria-hidden="true" />
          {!ENDPOINT_PEDIDO && (
            <Pendiente bloque>pegar la URL del receptor de Google (apps-script/LEEME.md) en ENDPOINT_PEDIDO</Pendiente>
          )}

          <ol className="progreso" aria-label="Pasos del pedido">
            {PASOS.map((t, i) => (
              <li key={t} className={i === paso ? 'actual' : i < paso ? 'hecho' : ''} aria-current={i === paso ? 'step' : undefined}>
                <span>{i + 1}</span> {t}
              </li>
            ))}
          </ol>

          {/* Paso 1 */}
          <fieldset data-paso="0" hidden={paso !== 0}>
            <legend>¿Qué necesitas?</legend>
            <div className="opciones">
              <label className={`opcion ${ficha ? 'activa' : ''}`}>
                <input type="radio" name="servicio" value={valorServicio('Ficha reducida')} checked={ficha} onChange={() => setServicio('ficha')} />
                <FileText aria-hidden="true" /> <span><strong>Ficha reducida</strong><small>Para matricular un vehículo importado</small></span>
              </label>
              <label className={`opcion ${duplicado ? 'activa' : ''}`}>
                <input type="radio" name="servicio" value={valorServicio('Duplicado de ficha técnica')} checked={duplicado} onChange={() => setServicio('duplicado')} />
                <Copy aria-hidden="true" /> <span><strong>Duplicado de ficha técnica</strong><small>Perdida o deteriorada, vehículo ya matriculado</small></span>
              </label>
              <label className={`opcion ${!conFicha ? 'activa' : ''}`}>
                <input type="radio" name="servicio" value="Homologación o reforma" checked={!conFicha} onChange={() => setServicio('reforma')} />
                <Wrench aria-hidden="true" /> <span><strong>Homologación o reforma</strong><small>Presupuesto sin compromiso</small></span>
              </label>
            </div>

            {conFicha && (
              <>
                <label className="check">
                  <input type="checkbox" checked={urgente} onChange={(e) => setUrgente(e.target.checked)} />
                  <span><strong>Urgente, en 2 horas</strong> desde la documentación completa y el pago: 75 € + IVA (90,75 €).</span>
                </label>
                {urgente && <p><Pendiente>horario del servicio urgente</Pendiente></p>}
              </>
            )}

            {conFicha ? (
              <>
                <div className="campos-2">
                  <label>
                    Tipo de vehículo
                    <select name="categoria" required defaultValue="">
                      <option value="" disabled>Elige una opción</option>
                      <option>Turismo (M1)</option>
                      <option>Furgoneta o comercial ligero (N1)</option>
                      <option>Moto</option>
                      <option>Clásico</option>
                      <option>Otra categoría</option>
                    </select>
                  </label>
                  {ficha && (
                    <label>
                      País de procedencia
                      <select name="pais" required defaultValue="">
                        <option value="" disabled>Elige un país</option>
                        {PAISES.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </label>
                  )}
                </div>
                <label>Marca y modelo<input name="vehiculo" required placeholder="Ej.: Volkswagen Golf 2.0 TDI" /></label>
                <div className="campos-2">
                  <label>
                    ¿Los cuatro neumáticos son iguales?
                    <select name="neumaticos_iguales" value={ruedasIguales === 'si' ? 'Sí' : 'No'} onChange={(e) => setRuedasIguales(e.target.value === 'Sí' ? 'si' : 'no')}>
                      <option>Sí</option><option>No</option>
                    </select>
                  </label>
                  <label>
                    ¿Lleva enganche de remolque?
                    <select name="enganche" value={enganche === 'si' ? 'Sí' : 'No'} onChange={(e) => setEnganche(e.target.value === 'Sí' ? 'si' : 'no')}>
                      <option>No</option><option>Sí</option>
                    </select>
                  </label>
                </div>
              </>
            ) : (
              <div key={prefill?.n ?? 0} className="campos-reforma">
                <label>
                  Tipo de vehículo
                  <select name="tipo_vehiculo" required defaultValue={prefill?.vehiculo ?? ''}>
                    <option value="" disabled>Elige una opción</option>
                    <option>Moto</option>
                    <option>Coche</option>
                    <option>Furgoneta</option>
                    <option>Camper</option>
                    <option>Camión</option>
                  </select>
                </label>
                <label>Marca y modelo<input name="vehiculo" required placeholder="Ej.: Fiat Ducato" /></label>
                <label>
                  Qué quieres homologar
                  <textarea name="reformas" rows="3" required defaultValue={prefill?.reformas?.join(', ') ?? ''} placeholder="Ej.: camperización, placa solar y toldo; homologación individual; pasar a histórico" />
                </label>
              </div>
            )}
          </fieldset>

          {/* Paso 2 */}
          <fieldset data-paso="1" hidden={paso !== 1}>
            <legend>Documentación</legend>
            {conFicha ? (
              // key: al cambiar de servicio, los archivos elegidos no pasan de uno a otro.
              <Fragment key={servicio}>
                {duplicado && <Pendiente bloque>confirmar la documentación del duplicado (por ejemplo, si hace falta la ficha deteriorada)</Pendiente>}
                <Archivo nombre="permiso" titulo={ficha ? 'Permiso de circulación extranjero' : 'Permiso de circulación'} ayuda="Foto clara, por las dos caras" requerido />
                <Archivo nombre="placa" titulo="Placa del fabricante" ayuda="Con el bastidor (VIN) bien legible" requerido />
                <Archivo nombre="fotos" titulo="Fotos del vehículo" ayuda="Frontal, trasera y los dos laterales" requerido />
                {ruedasIguales === 'si' ? (
                  <Archivo nombre="neumaticos" titulo="Neumáticos" ayuda="Una foto de un neumático, con la medida legible" requerido />
                ) : (
                  <>
                    <Archivo nombre="neumaticos_delanteros" titulo="Neumáticos delanteros" ayuda="Una foto, con la medida legible" requerido />
                    <Archivo nombre="neumaticos_traseros" titulo="Neumáticos traseros" ayuda="Una foto, con la medida legible" requerido />
                  </>
                )}
                {enganche === 'si' && <Archivo nombre="placa_enganche" titulo="Placa del enganche" ayuda="Foto de la placa del enganche de remolque" requerido />}
              </Fragment>
            ) : (
              <Archivo nombre="fotos" titulo="Fotos del vehículo y de la reforma" ayuda="Opcional, ayudan a darte un presupuesto más ajustado" />
            )}
            <p className="ayuda">¿Prefieres hacer las fotos con calma? Sigue sin ellas y mándalas luego por WhatsApp.</p>
          </fieldset>

          {/* Paso 3 */}
          <fieldset data-paso="2" hidden={paso !== 2}>
            <legend>Tus datos</legend>
            <div className="campos-2">
              <label>Nombre<input name="nombre" autoComplete="name" required /></label>
              <label>Teléfono<input name="telefono" type="tel" autoComplete="tel" required /></label>
            </div>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <div className="campos-2">
              <label>
                Eres…
                <select name="tipo_cliente" required defaultValue="">
                  <option value="" disabled>Elige una opción</option>
                  <option>Particular</option>
                  <option>Compraventa / importador</option>
                  <option>Gestoría</option>
                  <option>Taller</option>
                </select>
              </label>
              {ficha && <label>Provincia de la ITV<input name="provincia_itv" required placeholder="Ej.: Madrid" /></label>}
            </div>
            {ficha && <label>Estación ITV (si ya la sabes)<input name="estacion_itv" placeholder="Opcional" /></label>}
            <label>Factura a nombre de empresa: CIF<input name="cif" placeholder="Opcional" /></label>
          </fieldset>

          {/* Paso 4 */}
          <fieldset data-paso="3" hidden={paso !== 3}>
            <legend>Resumen</legend>
            <dl className="resumen">
              <dt>Servicio</dt><dd>{resumen.servicio}</dd>
              <dt>Vehículo</dt><dd>{[resumen.categoria || resumen.tipo_vehiculo, resumen.vehiculo].filter(Boolean).join(' · ')}</dd>
              {!conFicha && <><dt>Qué homologar</dt><dd>{resumen.reformas}</dd></>}
              {ficha && <><dt>Procedencia</dt><dd>{resumen.pais}</dd></>}
              {ficha && <><dt>ITV</dt><dd>{[resumen.estacion_itv, resumen.provincia_itv].filter(Boolean).join(', ')}</dd></>}
              <dt>Contacto</dt><dd>{[resumen.nombre, resumen.telefono, resumen.email].filter(Boolean).join(' · ')}</dd>
              {conFicha ? (
                <>
                  <dt>Precio</dt>
                  <dd>
                    {urgente
                      ? <>75 € + IVA (90,75 €) · URGENTE: entrega en 2 h desde la documentación completa y el pago <Pendiente>horario del servicio urgente</Pendiente></>
                      : '50 € + IVA (60,50 €) · entrega en 12 h desde la documentación completa y el pago'}
                  </dd>
                </>
              ) : (
                <><dt>Precio</dt><dd>Te paso presupuesto sin compromiso</dd><dt>Plazo</dt><dd>Reformas: de 10 a 12 días, según el laboratorio</dd></>
              )}
            </dl>
            <p className="ayuda">
              Pago por transferencia bancaria. Reviso tu documentación, te confirmo {duplicado ? 'que puedo hacerlo' : 'que el vehículo es apto'} y te
              envío el importe y los datos para la transferencia. Empiezo en cuanto recibo el pago.
            </p>
            <label className="check">
              <input type="checkbox" name="privacidad" required />
              <span>He leído y acepto la <a href="/privacidad/" target="_blank">política de privacidad</a>.</span>
            </label>
          </fieldset>

          <div className="pedido__botones">
            {paso > 0 && (
              <button type="button" className="boton boton--secundario" onClick={() => ir(paso - 1)}>
                <ArrowLeft size={18} aria-hidden="true" /> Atrás
              </button>
            )}
            {paso < 3 ? (
              <button type="button" className="boton" onClick={() => ir(paso + 1)}>
                Siguiente <ArrowRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="boton" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? 'Enviando…' : 'Enviar pedido'}
              </button>
            )}
          </div>
          {aviso && <p className="formulario__aviso" role="status">{aviso}</p>}
        </form>
      </div>
    </section>
  );
}
