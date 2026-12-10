import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {
  MessageCircle, Phone, UserRound, Clock, Send, ShieldCheck, FileText, BadgeCheck,
  Wrench, ClipboardCheck, ArrowRight, Store, Building2, Car,
} from 'lucide-react';
import { NEGOCIO, waLink, HERO_VIDEO, FOTO_ALEJANDRO, FAQ } from '../data/negocio';
import Pendiente from './Pendiente';
import { reduceMovimiento } from '../lib/scrollSuave';

/* ---------- Hero ---------- */
export function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (reduceMovimiento()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero__anim', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  const conVideo = HERO_VIDEO.src && !reduceMovimiento();
  return (
    <section className="hero" ref={ref}>
      {conVideo ? (
        <video className="hero__video" autoPlay muted loop playsInline preload="metadata" poster={HERO_VIDEO.poster ?? undefined}>
          <source src={HERO_VIDEO.src} type="video/mp4" />
        </video>
      ) : (
        <div className="hero__video hero__video--vacio" aria-hidden="true" />
      )}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="contenedor hero__contenido">
        {!HERO_VIDEO.src && (
          <Pendiente>vídeo de fondo del hero (coches reales, en bucle, sin sonido)</Pendiente>
        )}
        <p className="antetitulo antetitulo--claro hero__anim">Fichas técnicas reducidas · Homologaciones · Jaén</p>
        <h1 className="hero__anim">
          ¿Importas coches? Tu <em>ficha reducida</em> en 12 horas
        </h1>
        <p className="hero__sub hero__anim">
          Firmada por un ingeniero colegiado. Yo mismo la envío a la ITV.
        </p>
        <div className="hero__botones hero__anim">
          <a className="boton boton--grande" href={waLink()} target="_blank" rel="noopener">
            <MessageCircle size={20} aria-hidden="true" /> Enviar documentación por WhatsApp
          </a>
          <a className="boton boton--grande boton--claro" href={NEGOCIO.telefonoHref}>
            <Phone size={20} aria-hidden="true" /> Llamar · {NEGOCIO.telefono}
          </a>
        </div>
        <ul className="hero__datos hero__anim">
          <li><BadgeCheck size={18} aria-hidden="true" /> Colegiado nº {NEGOCIO.colegiado} · {NEGOCIO.colegioCorto}</li>
          <li><Send size={18} aria-hidden="true" /> 100 % a distancia, para cualquier provincia</li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- Ventajas ---------- */
const VENTAJAS = [
  { Icono: UserRound, t: 'El ingeniero que te atiende es el que firma', d: 'Sin centralitas ni intermediarios. Hablas directamente conmigo, mano a mano.' },
  { Icono: Clock, t: 'Ficha reducida en 12 horas', d: 'Desde que recibo la documentación completa.' },
  { Icono: Send, t: 'Yo la envío a la ITV', d: 'Mando la documentación por email a la estación ITV para que la revisen antes. Tú solo llevas el coche.' },
  { Icono: ShieldCheck, t: 'Conozco la ITV por dentro', d: 'He trabajado en una estación ITV con vehículos importados y reformas. Cada documento sale pensado para la inspección.' },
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
          <li>permiso de circulación extranjero (las dos caras);</li>
          <li>COC o documentación del fabricante, si la tienes;</li>
          <li>fotos del vehículo: exterior, placa del fabricante con el bastidor (VIN) y, si lleva enganche de remolque, la placa del enganche.</li>
        </ul>
      </>
    ),
  },
  { t: 'En 12 horas tienes la ficha', d: 'Firmada por mí, ingeniero técnico industrial colegiado.' },
  { t: 'La envío a la ITV', d: 'Mando yo mismo la documentación a la estación ITV que elijas para que la revisen.' },
  { t: 'Pasas la ITV y matriculas', d: 'Llevas el coche a la inspección y matriculas.' },
];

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
              importado cuando no tienes el certificado de conformidad europeo (COC) o este no basta.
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
              <li>
                Motos, clásicos y otras categorías <Pendiente>confirmar si se ofrecen</Pendiente>
              </li>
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
            <p className="precio__iva">60,50 € IVA incluido</p>
            <Pendiente>confirmar si se publica el precio</Pendiente>
            <a className="boton" href={waLink()} target="_blank" rel="noopener">
              Pide tu ficha reducida <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="precio precio--pro aparece">
            <p className="precio__etiqueta">Descuento para profesionales</p>
            <ul className="tabla-descuentos">
              <li><span>De 10 a 20 fichas al mes</span><strong>−10 %</strong></li>
              <li><span>Más de 20 fichas al mes</span><strong>−15 %</strong></li>
            </ul>
            <p>Compraventas, importadores y gestorías.</p>
            <p className="pago">
              Pago: transferencia, Bizum o efectivo. <Pendiente>confirmar formas de pago</Pendiente>
            </p>
          </div>
        </div>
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
        <p className="nota">
          Ámbito: Jaén y provincia; consúltame para el resto de Andalucía.{' '}
          <Pendiente>confirmar ámbito geográfico de las reformas</Pendiente>
        </p>

        <div className="taller aparece">
          <Building2 size={32} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <h3>¿Eres taller? Trabajemos juntos</h3>
            <p>Tú haces la reforma y yo me encargo del proyecto y de la documentación. Escríbeme y te paso la ficha de alta de taller colaborador.</p>
          </div>
          <a className="boton boton--secundario" href={waLink('Hola Alejandro, tengo un taller y me interesa colaborar.')} target="_blank" rel="noopener">
            Hablemos
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sobre mí ---------- */
export function SobreMi() {
  return (
    <section id="sobre-mi" className="seccion seccion--secundario">
      <div className="contenedor sobre-mi">
        <div className="sobre-mi__foto">
          {FOTO_ALEJANDRO ? (
            <img src={FOTO_ALEJANDRO} alt={`${NEGOCIO.titular}, ingeniero técnico industrial`} loading="lazy" />
          ) : (
            <div className="foto-hueco">
              <span aria-hidden="true">AV</span>
              <Pendiente>foto profesional de Alejandro</Pendiente>
            </div>
          )}
        </div>
        <div>
          <p className="antetitulo">Sobre mí</p>
          <h2>Soy <em>Alejandro</em> Varjas</h2>
          <p className="entradilla">
            Ingeniero técnico industrial colegiado en Jaén (nº {NEGOCIO.colegiado}). Antes de dedicarme a esto trabajé
            en una estación ITV, al otro lado del mostrador: supervisaba las previas de matriculación de vehículos
            importados y revisaba los proyectos de reforma antes de su inspección. Por eso sé qué mira la ITV y preparo
            cada documento para que pase a la primera.
          </p>
          <p>
            Trabajo de forma directa: el ingeniero que te contesta al teléfono o al WhatsApp es el mismo que firma tu
            ficha. Sin intermediarios ni esperas.
          </p>
          <ul className="trayectoria">
            <li><strong>2025</strong> Estación ITV Applus+ Iteuve (Alcobendas): vehículos importados y reformas de importancia.</li>
            <li><strong>2022–2024</strong> MecUp, Universidad de Jaén: ensayos y validación de faros de automóvil.</li>
            <li><strong>Formación</strong> Ingeniería Técnica Industrial, especialidad Mecánica, Universidad de Jaén.</li>
          </ul>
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
              <p>{f.a}</p>
            </details>
          ))}
          <details>
            <summary>¿Cómo se paga?</summary>
            <p>
              Por transferencia, Bizum o efectivo. <Pendiente>confirmar formas de pago</Pendiente>
            </p>
          </details>
        </div>
      </div>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </section>
  );
}
