import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  Clock, Send, ShieldCheck, FileText, BadgeCheck,
  Wrench, ClipboardCheck, ArrowRight, Store, Building2, Car, Camera, Tag, Link2, Disc, CalendarClock, BatteryCharging, Globe, Clock3, Landmark,
} from 'lucide-react';
import { waLink, HERO_VIDEO, MEDIA_MOVIL, FAQ, COLABORACION } from '../data/negocio';
import IconoWhatsApp from './IconoWhatsApp';
import Pendiente from './Pendiente';
import { reduceMovimiento, irA } from '../lib/scrollSuave';

/* ---------- Hero ---------- */
function useMedia(consulta) {
  const [coincide, setCoincide] = useState(() => window.matchMedia(consulta).matches);
  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const alCambiar = () => setCoincide(mq.matches);
    mq.addEventListener('change', alCambiar);
    return () => mq.removeEventListener('change', alCambiar);
  }, [consulta]);
  return coincide;
}

export function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (reduceMovimiento()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero__anim', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  const movil = useMedia(MEDIA_MOVIL);
  const video = movil ? HERO_VIDEO.movil : HERO_VIDEO;
  const conVideo = video.src && !reduceMovimiento();
  return (
    <section className="hero" ref={ref}>
      {conVideo ? (
        // key: al girar el móvil o cambiar de tamaño, se monta de nuevo con el vídeo que toca.
        <video key={video.src} className="hero__video" autoPlay muted loop playsInline preload="metadata" poster={video.poster ?? undefined}>
          <source src={video.src} type="video/mp4" />
        </video>
      ) : (
        <div className="hero__video hero__video--vacio" aria-hidden="true" />
      )}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="contenedor hero__contenido">
        <p className="antetitulo antetitulo--claro hero__anim">Fichas técnicas reducidas · Homologaciones · Toda España</p>
        <h1 className="hero__anim">
          ¿Importas coches? Tu <em>ficha reducida</em> en 12 horas
        </h1>
        <p className="hero__sub hero__anim">
          Firmada por un ingeniero colegiado. Yo mismo la envío a la ITV.
        </p>
        <p className="hero__precio hero__anim">
          <strong>50 € + IVA</strong> <span>· entrega en 12 h</span>
        </p>
        <div className="hero__botones hero__anim">
          <a className="boton boton--grande" href="#pedir">
            Pedir mi ficha reducida <ArrowRight size={20} aria-hidden="true" />
          </a>
          <a className="boton boton--grande boton--claro" href={waLink()} target="_blank" rel="noopener">
            <IconoWhatsApp size={20} /> Por WhatsApp
          </a>
        </div>
        <ul className="hero__datos hero__anim">
          <li><BadgeCheck size={18} aria-hidden="true" /> Firmada por ingeniero colegiado</li>
          <li><Send size={18} aria-hidden="true" /> Enviada a la ITV que elijas</li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- Ventajas ---------- */
const VENTAJAS = [
  { Icono: BadgeCheck, t: 'Firmada por ingeniero colegiado', d: 'Ingeniero técnico industrial colegiado, con firma válida para cualquier estación ITV de España.' },
  { Icono: Clock, t: 'Ficha reducida en 12 horas', d: 'Desde que recibo la documentación completa y el pago.' },
  { Icono: Send, t: 'Yo la envío a la ITV', d: 'Mando la documentación por email a la estación ITV para que la revisen antes. Tú solo llevas el coche.' },
  { Icono: ShieldCheck, t: '100 % online', d: 'Todo por la web, WhatsApp o email. Sin desplazamientos y desde cualquier provincia.' },
];

export function Ventajas() {
  return (
    <section className="seccion" aria-label="Por qué trabajar conmigo">
      <div className="contenedor rejilla-4">
        {VENTAJAS.map(({ Icono, t, d }) => (
          <div key={t} className="ventaja aparece">
            <span className="icono-circulo"><Icono size={26} strokeWidth={1.6} aria-hidden="true" /></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ficha reducida ---------- */
const PASOS_FICHA = [
  {
    t: 'Envíame la documentación',
    d: (
      <>
        Por WhatsApp o email:
        <ul>
          <li>foto clara del permiso de circulación extranjero, por las dos caras;</li>
          <li>placa del fabricante;</li>
          <li>fotos del vehículo: frontal, trasera y laterales;</li>
          <li>foto de los neumáticos que lleva puestos;</li>
          <li>si lleva enganche de remolque, foto de su placa.</li>
        </ul>
      </>
    ),
  },
  { t: 'Te confirmo y pagas', d: 'Reviso que tu vehículo es apto para ficha reducida y te paso el importe. El pago es por transferencia bancaria, antes de empezar.' },
  { t: 'En 12 horas, ficha firmada y enviada a la ITV', d: 'Desde que recibo el pago. Mando yo mismo la documentación a la estación ITV que elijas para que la revisen.' },
  { t: 'Pasas la ITV y matriculas', d: 'Llevas el coche a la inspección y matriculas.' },
];

// Lleva al formulario de pedido con el servicio ya elegido.
const elegirServicio = (servicio) => window.dispatchEvent(new CustomEvent('elegir-servicio', { detail: servicio }));

function PrecioUrgente() {
  return (
    <>
      <p className="precio__iva"><strong>Urgente en 2 h:</strong> 75 € + IVA (90,75 €)</p>
      <Pendiente>horario del servicio urgente</Pendiente>
    </>
  );
}

export function FichaReducida() {
  return (
    <section id="ficha-reducida" className="seccion seccion--gris">
      <div className="contenedor">
        <p className="antetitulo">Servicio principal</p>
        <h2>Ficha técnica reducida para <em>matricular</em> tu vehículo importado</h2>
        <div className="dos-columnas">
          <div>
            <p className="entradilla">
              La ficha técnica reducida recoge las características técnicas del vehículo: dimensiones, masas, motor,
              neumáticos… Es necesaria para pasar la ITV previa a la matriculación y matricular en España un vehículo
              importado que no tiene certificado de conformidad europeo (COC). Si tu vehículo tiene COC, no la necesitas.
            </p>
            <p>
              La redacto y la firmo a partir de la documentación del fabricante y del permiso de circulación de origen.
            </p>
          </div>
          <div className="caja">
            <h3><Car size={20} aria-hidden="true" /> Vehículos</h3>
            <ul className="lista-check">
              <li>Turismos (M1)</li>
              <li>Furgonetas y comerciales ligeros (N1)</li>
              <li>Motos, clásicos y otras categorías</li>
            </ul>
            <h3><Store size={20} aria-hidden="true" /> Para quién</h3>
            <p>Compraventas, importadores, gestorías y particulares con un vehículo importado de la UE pendiente de matricular.</p>
          </div>
        </div>

        <h3 className="subtitulo">Cómo <em>trabajo</em></h3>
        <ol className="pasos">
          {PASOS_FICHA.map((p, i) => (
            <li key={p.t} className="paso aparece">
              <span className="paso__num">{i + 1}</span>
              <h4>{p.t}</h4>
              <div>{p.d}</div>
            </li>
          ))}
        </ol>

        <div className="precios">
          <div className="precio aparece">
            <p className="precio__etiqueta">Ficha reducida</p>
            <p className="precio__cifra">50 € <small>+ IVA</small></p>
            <p className="precio__iva">60,50 € IVA incluido · entrega en 12 h</p>
            <PrecioUrgente />
            <ul className="lista-check garantias">
              <li>Ficha firmada y enviada a la estación ITV que elijas</li>
              <li>Si la ITV pide cambios en la ficha, se corrigen sin coste</li>
              <li>Si tu vehículo no es apto para ficha reducida, te lo digo antes y no pagas nada</li>
            </ul>
            <a className="boton" href="#pedir" onClick={() => elegirServicio('ficha')}>
              Pedir mi ficha reducida <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="precio aparece">
            <p className="precio__etiqueta">Duplicado de ficha técnica</p>
            <p className="precio__cifra">50 € <small>+ IVA</small></p>
            <p className="precio__iva">60,50 € IVA incluido · entrega en 12 h</p>
            <PrecioUrgente />
            <p>
              Para un vehículo ya matriculado que ha perdido la ficha técnica o la tiene deteriorada. El plazo cuenta
              desde que recibo la documentación completa y el pago.
            </p>
            <Pendiente>documentación necesaria y en qué casos lo emite la ITV o la DGT sin ficha de ingeniero</Pendiente>
            <a className="boton" href="#pedir" onClick={() => elegirServicio('duplicado')}>
              Pedir un duplicado <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="precio precio--pro aparece">
            <p className="precio__etiqueta">¿Eres profesional?</p>
            <h3 className="precio__titulo">Descuentos por volumen</h3>
            <p>
              Compraventas, importadores y gestorías: si haces fichas reducidas cada mes, escríbeme y te cuento los
              descuentos.
            </p>
            <a className="boton boton--whatsapp" href={waLink(COLABORACION.profesionales.mensaje)} target="_blank" rel="noopener">
              <IconoWhatsApp size={20} /> Preguntar por WhatsApp
            </a>
            <p className="pago">
              Pago por transferencia bancaria, antes de empezar el trabajo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Qué tienes que enviar ---------- */
const DOCUMENTOS = [
  { Icono: FileText, t: 'Permiso de circulación extranjero', d: 'Foto clara, por las dos caras.' },
  { Icono: Tag, t: 'Placa del fabricante', d: 'Con el número de bastidor (VIN) y la contraseña de homologación bien legibles.' },
  { Icono: Camera, t: 'Fotos del vehículo', d: 'Frontal, trasera y los dos laterales.' },
  { Icono: Disc, t: 'Neumáticos', d: 'Foto de los que lleva puestos, con la medida legible. Si los cuatro son iguales, basta con una; si no, una de los delanteros y otra de los traseros.' },
  { Icono: Link2, t: 'Placa del enganche', d: 'Solo si lleva enganche de remolque.' },
];

export function QueEnviar() {
  return (
    <section id="que-enviar" className="seccion">
      <div className="contenedor">
        <p className="antetitulo">Documentación</p>
        <h2>Qué tienes que <em>enviar</em></h2>
        <p className="entradilla">
          Fotos nítidas, completas y sin reflejos. Puedes subirlas en el formulario de pedido o mandarlas por WhatsApp.
        </p>
        <ul className="documentos">
          {DOCUMENTOS.map(({ Icono, t, d }) => (
            <li key={t} className="documento aparece">
              <span className="icono-circulo"><Icono size={24} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Proceso de homologación (3 pasos) ---------- */
const PASOS_REFORMA = [
  { Icono: FileText, t: 'Cuéntame la reforma', d: 'Envíame fotos y qué quieres hacer. Te digo qué documentación necesita y te paso presupuesto sin compromiso.' },
  { Icono: Wrench, t: 'Proyecto y taller', d: 'Preparo y firmo el proyecto técnico cuando la reforma lo requiere. El taller ejecuta la reforma y emite su certificado.' },
  { Icono: ClipboardCheck, t: 'Final de obra e ITV', d: 'Firmo el certificado de final de obra y llevas el vehículo a la ITV para legalizar la reforma.' },
];

export function ProcesoHomologacion() {
  return (
    <section className="seccion">
      <div className="contenedor">
        <p className="antetitulo">Homologaciones</p>
        <h2>Legaliza tu reforma <em>en 3 pasos</em></h2>
        <p className="entradilla">
          Si modificas tu vehículo después de matricularlo, la reforma tiene que legalizarse para pasar la ITV. Según
          el tipo de reforma hace falta un proyecto técnico, un certificado de final de obra firmado por un ingeniero
          y el certificado del taller que la ejecuta.
        </p>
        <ol className="rejilla-3">
          {PASOS_REFORMA.map(({ Icono, t, d }, i) => (
            <li key={t} className="paso-reforma aparece">
              <span className="icono-circulo"><Icono size={26} strokeWidth={1.6} aria-hidden="true" /></span>
              <span className="paso-reforma__num">Paso {i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <ul className="datos-reforma">
          <li className="aparece">
            <CalendarClock size={22} aria-hidden="true" />
            <span><strong>Plazo: de 10 a 12 días</strong>, según el laboratorio.</span>
          </li>
          <li className="aparece">
            <Globe size={22} aria-hidden="true" />
            <span><strong>En toda España</strong>, sin necesidad de ver el vehículo en persona.</span>
          </li>
        </ul>

        <div className="taller aparece">
          <Building2 size={32} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <h3>¿Eres taller? Trabajemos juntos</h3>
            <p>Tú haces la reforma y yo me encargo del proyecto y de la documentación. Escríbeme y te paso la ficha de alta de taller colaborador.</p>
          </div>
          <a className="boton boton--whatsapp" href={waLink(COLABORACION.talleres.mensaje)} target="_blank" rel="noopener">
            <IconoWhatsApp size={20} /> Hablemos
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Botones de consulta (WhatsApp o formulario de pedido) ---------- */
function Consultar({ mensaje, vehiculo = '', asunto }) {
  const alFormulario = () => {
    window.dispatchEvent(new CustomEvent('prefill-reforma', { detail: { vehiculo, reformas: [asunto] } }));
    irA(document.getElementById('pedir'), -80);
  };
  return (
    <div className="consultar">
      <a className="boton boton--whatsapp" href={waLink(mensaje)} target="_blank" rel="noopener">
        <IconoWhatsApp size={20} /> Consultar por WhatsApp
      </a>
      <button type="button" className="boton boton--secundario" onClick={alFormulario}>
        Con el formulario <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------- Homologación individual o unitaria ---------- */
const PASOS_INDIVIDUAL = [
  { t: 'Cuéntame tu vehículo', d: 'Mándame fotos y la documentación de origen que tengas. Te digo si necesita homologación individual y qué hay que hacer.' },
  { t: 'Estudio y adaptaciones', d: 'Reviso qué requisitos tiene que cumplir el vehículo y qué adaptaciones necesita para cumplirlos.' },
  { t: 'Servicio técnico, ITV y matrícula', d: 'Con el informe del servicio técnico se tramita la homologación. Después, el vehículo pasa la ITV y se matricula.' },
];

export function HomologacionIndividual() {
  return (
    <section id="homologacion-individual" className="seccion seccion--gris">
      <div className="contenedor">
        <p className="antetitulo">Homologaciones</p>
        <h2>Homologación <em>individual</em> o unitaria</h2>
        <div className="dos-columnas">
          <div>
            <p className="entradilla">
              Es la homologación de un vehículo concreto que no tiene una homologación de tipo válida en España ni en la
              Unión Europea. En lugar de homologar un modelo entero, se comprueba que esa unidad cumple los requisitos
              técnicos para poder matricularla. Está regulada por el Real Decreto 750/2010.
            </p>
            <p>
              Si tu vehículo viene de otro país de la UE con homologación europea, no la necesitas: te basta con el COC o
              con la <a href="#ficha-reducida">ficha reducida</a>.
            </p>
            <Consultar
              mensaje="Hola Alejandro, necesito una homologación individual para mi vehículo."
              asunto="Homologación individual o unitaria"
            />
          </div>
          <div className="caja">
            <h3><Globe size={20} aria-hidden="true" /> ¿Cuándo se necesita?</h3>
            <ul className="lista-check">
              <li>Vehículos importados de fuera de la Unión Europea (Estados Unidos, Japón…)</li>
              <li>Vehículos de fabricación artesanal</li>
              <li>Prototipos</li>
            </ul>
          </div>
        </div>
        <ol className="pasos">
          {PASOS_INDIVIDUAL.map((p, i) => (
            <li key={p.t} className="paso aparece">
              <span className="paso__num">{i + 1}</span>
              <h4>{p.t}</h4>
              <div>{p.d}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Coches históricos ---------- */
const CASOS_HISTORICO = [
  {
    t: 'Matriculado en España y sin reformas',
    d: 'Es el caso más sencillo. Escríbeme y te digo si tu coche necesita informe técnico o si puedes hacer el trámite tú mismo.',
  },
  {
    t: 'Matriculado en España y con reformas',
    d: 'Hace falta un informe técnico que acredite que las reformas son admisibles en un vehículo histórico. El coche conserva su matrícula.',
  },
  {
    t: 'Sin matrícula española',
    d: 'Importado o dado de baja definitiva. El procedimiento es más largo: además del informe del servicio técnico, hay que acreditar sus características técnicas si no hay documentación del fabricante.',
  },
  {
    t: 'Ya es histórico y quieres reformarlo',
    d: 'Antes de empezar, conviene saber si la reforma es compatible con mantener la catalogación como histórico. Cuéntame qué quieres hacer.',
  },
];

export function Historicos() {
  return (
    <section id="historicos" className="seccion">
      <div className="contenedor">
        <p className="antetitulo">Homologaciones</p>
        <h2>Coches <em>históricos</em></h2>
        <div className="dos-columnas">
          <div>
            <p className="entradilla">
              Un vehículo de más de 30 años puede catalogarse como histórico. Lo que hay que hacer depende de si tiene
              matrícula española y de si lleva reformas.
            </p>
            <p>
              La catalogación tiene ventajas, como una ITV menos frecuente y, según el ayuntamiento, bonificaciones en el
              impuesto de circulación.
            </p>
            <Consultar
              mensaje="Hola Alejandro, quiero pasar mi coche a histórico."
              vehiculo="Coche"
              asunto="Catalogación como vehículo histórico"
            />
          </div>
          <div className="caja">
            <h3><Clock3 size={20} aria-hidden="true" /> Requisitos básicos</h3>
            <ul className="lista-check">
              <li>Más de 30 años desde su fabricación</li>
              <li>Conservado en su estado original, o con reformas admisibles en un histórico</li>
            </ul>
          </div>
        </div>
        <h3 className="subtitulo">Cada caso, <em>un trámite</em></h3>
        <ul className="casos">
          {CASOS_HISTORICO.map((c, i) => (
            <li key={c.t} className="caso aparece">
              <span className="caso__num">{i + 1}</span>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </li>
          ))}
        </ul>
        <p className="nota"><Landmark size={16} aria-hidden="true" /> Te acompaño en todo el trámite hasta que el vehículo queda catalogado.</p>
      </div>
    </section>
  );
}

/* ---------- Calculadoras (enlace a la página) ---------- */
const HERRAMIENTAS = [
  {
    Icono: Disc,
    t: 'Neumáticos equivalentes',
    d: '¿Puedes montar otra medida sin homologar? Compara tu neumático con el nuevo: diámetro, índice de carga, código de velocidad y carga por eje.',
    h: '/calculadoras/#neumaticos',
  },
  {
    Icono: BatteryCharging,
    t: 'Consumo eléctrico camper',
    d: 'Suma el consumo de cada equipo de tu furgoneta, a 12 V y a 230 V, y calcula qué batería necesitas.',
    h: '/calculadoras/#consumo-camper',
  },
];

export function Herramientas() {
  return (
    <section className="seccion seccion--gris" aria-labelledby="herramientas-t">
      <div className="contenedor">
        <p className="antetitulo">Herramientas gratuitas</p>
        <h2 id="herramientas-t">Calculadoras para tu <em>vehículo</em></h2>
        <div className="herramientas">
          {HERRAMIENTAS.map(({ Icono, t, d, h }) => (
            <a key={t} href={h} className="herramienta aparece">
              <span className="icono-circulo"><Icono size={26} strokeWidth={1.6} aria-hidden="true" /></span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="herramienta__ir">Abrir calculadora <ArrowRight size={18} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Preguntas frecuentes ---------- */
export function Preguntas() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section id="preguntas" className="seccion">
      <div className="contenedor contenedor--estrecho">
        <p className="antetitulo">Preguntas frecuentes</p>
        <h2>Lo que más <em>me preguntan</em></h2>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}{f.pendiente && <> <Pendiente>{f.pendiente}</Pendiente></>}</p>
            </details>
          ))}
          <details>
            <summary>¿Cómo se paga?</summary>
            <p>
              Por transferencia bancaria, antes de empezar. Cuando reviso tu documentación y confirmo que el vehículo es apto, te paso el importe y los datos para la transferencia. En cuanto recibo el pago, empiezo tu ficha.
            </p>
          </details>
        </div>
      </div>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </section>
  );
}
