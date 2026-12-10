import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import IconoWhatsApp from './IconoWhatsApp';
import { NEGOCIO, waLink } from '../data/negocio';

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

export function Cabecera({ enInicio = true }) {
  const [abierto, setAbierto] = useState(false);
  const p = enInicio ? '' : '/';
  const enlaces = [
    ['Ficha reducida', `${p}#ficha-reducida`],
    ['Homologaciones', `${p}#homologaciones`],
    ['Qué enviar', `${p}#que-enviar`],
    ['Preguntas', `${p}#preguntas`],
    ['Contacto', `${p}#pedir`],
  ];
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Logo />
        <nav className={`nav ${abierto ? 'abierta' : ''}`} aria-label="Principal">
          {enlaces.map(([t, h]) => (
            <a key={h} href={h} onClick={() => setAbierto(false)}>{t}</a>
          ))}
          <a className="boton boton--pequeno" href={`${p}#pedir`} onClick={() => setAbierto(false)}>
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
