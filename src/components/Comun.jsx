import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown, Disc, BatteryCharging, Briefcase, Wrench, Globe, Clock3 } from 'lucide-react';
import IconoWhatsApp from './IconoWhatsApp';
import { NEGOCIO, waLink, COLABORACION } from '../data/negocio';
import { bloquearScroll } from '../lib/scrollSuave';

export function BannerBorrador() {
  return (
    <div className="banner-borrador" role="note">
      BORRADOR · Lo marcado en amarillo está pendiente de confirmar. No publicar hasta completarlo.
    </div>
  );
}

export function Logo({ base = '/' }) {
  // PENDIENTE: logotipo provisional hecho con texto. Sustituir por el logo de Homologa Vehículos cuando esté.
  return (
    <a href={base} className="logo" aria-label={`${NEGOCIO.marca}, inicio`}>
      <span className="logo__monograma" aria-hidden="true">HV</span>
      <span className="logo__texto">HOMOLOGA<br />VEHÍCULOS</span>
    </a>
  );
}

const MENU = [
  { t: 'Ficha reducida', h: '#ficha-reducida' },
  {
    t: 'Homologaciones',
    items: [
      { t: 'Reformas de vehículos', h: '#homologaciones', Icono: Wrench },
      { t: 'Homologación individual o unitaria', h: '#homologacion-individual', Icono: Globe },
      { t: 'Coches históricos', h: '#historicos', Icono: Clock3 },
    ],
  },
  {
    t: 'Calculadoras',
    items: [
      { t: 'Neumáticos equivalentes', h: '/calculadoras/#neumaticos', Icono: Disc },
      { t: 'Consumo eléctrico camper', h: '/calculadoras/#consumo-camper', Icono: BatteryCharging },
    ],
  },
  {
    t: 'Colaboración',
    items: [
      { t: 'Profesionales', modal: 'profesionales', Icono: Briefcase },
      { t: 'Talleres', modal: 'talleres', Icono: Wrench },
    ],
  },
  { t: 'Preguntas', h: '#preguntas' },
];

function ModalColaboracion({ clave, onCerrar }) {
  const ref = useRef(null);
  const datos = clave ? COLABORACION[clave] : null;

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return undefined;
    if (clave && !dialogo.open) {
      dialogo.showModal();
      bloquearScroll(true);
    }
    return undefined;
  }, [clave]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-titulo"
      data-lenis-prevent
      onClose={() => { bloquearScroll(false); onCerrar(); }}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      {datos && (
        <div className="modal__caja">
          <button type="button" className="modal__cerrar" aria-label="Cerrar" onClick={() => ref.current.close()}>
            <X size={22} />
          </button>
          <p className="antetitulo">Colaboración · {datos.antetitulo}</p>
          <h2 id="modal-titulo">{datos.h}</h2>
          {datos.texto.map((p) => <p key={p}>{p}</p>)}
          <a className="boton boton--whatsapp boton--grande" href={waLink(datos.mensaje)} target="_blank" rel="noopener">
            <IconoWhatsApp size={22} /> {datos.boton}
          </a>
          <p className="modal__mensaje">
            Se abrirá WhatsApp con este mensaje: <q>{datos.mensaje}</q>
          </p>
        </div>
      )}
    </dialog>
  );
}

export function Cabecera({ enInicio = true }) {
  const [abierto, setAbierto] = useState(false);
  const [grupo, setGrupo] = useState(null);
  const [modal, setModal] = useState(null);
  const navRef = useRef(null);
  const p = enInicio ? '' : '/';

  // Cierra el desplegable al pulsar fuera o con Escape.
  useEffect(() => {
    if (!grupo) return undefined;
    const fuera = (e) => { if (!navRef.current?.contains(e.target)) setGrupo(null); };
    const escape = (e) => { if (e.key === 'Escape') setGrupo(null); };
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('keydown', escape);
    };
  }, [grupo]);

  // Enlaces directos (/#profesionales, /#talleres) y enlaces del pie abren su ventana.
  useEffect(() => {
    const clave = window.location.hash.slice(1);
    if (COLABORACION[clave]) setModal(clave);
    const abrir = (e) => setModal(e.detail);
    window.addEventListener('abrir-colaboracion', abrir);
    return () => window.removeEventListener('abrir-colaboracion', abrir);
  }, []);

  const cerrarTodo = () => { setAbierto(false); setGrupo(null); };
  const enlace = (h) => (h.startsWith('#') ? `${p}${h}` : h);

  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Logo />
        <nav ref={navRef} className={`nav ${abierto ? 'abierta' : ''}`} aria-label="Principal">
          {MENU.map((m) => (m.items ? (
            <div key={m.t} className={`nav__grupo ${grupo === m.t ? 'abierto' : ''}`}>
              <button
                type="button"
                className="nav__grupo-boton"
                aria-expanded={grupo === m.t}
                aria-controls={`submenu-${m.t}`}
                onClick={() => setGrupo(grupo === m.t ? null : m.t)}
              >
                {m.t} <ChevronDown size={16} aria-hidden="true" />
              </button>
              <ul className="nav__submenu" id={`submenu-${m.t}`}>
                {m.items.map(({ t, h, modal: clave, Icono }) => (
                  <li key={t}>
                    {clave ? (
                      <button type="button" onClick={() => { cerrarTodo(); setModal(clave); }}>
                        <Icono size={18} aria-hidden="true" /> {t}
                      </button>
                    ) : (
                      <a href={enlace(h)} onClick={cerrarTodo}><Icono size={18} aria-hidden="true" /> {t}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <a key={m.t} href={enlace(m.h)} onClick={cerrarTodo}>{m.t}</a>
          )))}
          <a className="boton boton--pequeno" href={`${p}#pedir`} onClick={cerrarTodo}>
            Pedir mi ficha
          </a>
        </nav>
        <button
          className="nav__toggle"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? <X /> : <Menu />}
        </button>
      </div>
      <ModalColaboracion clave={modal} onCerrar={() => setModal(null)} />
    </header>
  );
}

export function WhatsAppFlotante() {
  return (
    <a className="wa-flotante" href={waLink()} target="_blank" rel="noopener" aria-label="Escríbeme por WhatsApp">
      <IconoWhatsApp size={30} />
    </a>
  );
}

function EnlaceColaboracion({ clave, children }) {
  const abrir = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('abrir-colaboracion', { detail: clave }));
  };
  return <a href={`/#${clave}`} onClick={abrir}>{children}</a>;
}

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <Logo />
          <p>
            {NEGOCIO.titular}
            <br />
            Ingeniero técnico industrial colegiado nº {NEGOCIO.colegiado}
          </p>
        </div>
        <div>
          <h3>Contacto</h3>
          <p>
            <a href={waLink()} target="_blank" rel="noopener"><IconoWhatsApp size={15} /> {NEGOCIO.telefono}</a>
            <br />
            <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a>
            <br />
            <a href={NEGOCIO.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </div>
        <div>
          <h3>Herramientas</h3>
          <p>
            <a href="/calculadoras/#neumaticos">Neumáticos equivalentes</a>
            <br />
            <a href="/calculadoras/#consumo-camper">Consumo eléctrico camper</a>
            <br />
            <EnlaceColaboracion clave="profesionales">Colaboración: profesionales</EnlaceColaboracion>
            <br />
            <EnlaceColaboracion clave="talleres">Colaboración: talleres</EnlaceColaboracion>
          </p>
        </div>
        <div>
          <h3>Legal</h3>
          <p>
            <a href="/aviso-legal/">Aviso legal</a>
            <br />
            <a href="/privacidad/">Política de privacidad</a>
            <br />
            <a href="/cookies/">Política de cookies</a>
          </p>
        </div>
      </div>
      <div className="contenedor pie__final">© {new Date().getFullYear()} {NEGOCIO.marca}</div>
    </footer>
  );
}
