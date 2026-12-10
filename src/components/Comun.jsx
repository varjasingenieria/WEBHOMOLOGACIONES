import { useState } from 'react';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { NEGOCIO, waLink } from '../data/negocio';

export function BannerBorrador() {
  return (
    <div className="banner-borrador" role="note">
      BORRADOR · Lo marcado en amarillo está pendiente de confirmar. No publicar hasta completarlo.
    </div>
  );
}

export function Logo({ base = '/' }) {
  // Provisional: sustituir por los archivos reales de la carpeta LOGO (LOGO VARJAS INGENIERIA.png / AV.png).
  return (
    <a href={base} className="logo" aria-label={`${NEGOCIO.marca}, inicio`}>
      <span className="logo__monograma" aria-hidden="true">AV</span>
      <span className="logo__texto">VARJAS<br />INGENIERÍA</span>
    </a>
  );
}

export function Cabecera({ enInicio = true }) {
  const [abierto, setAbierto] = useState(false);
  const p = enInicio ? '' : '/';
  const enlaces = [
    ['Ficha reducida', `${p}#ficha-reducida`],
    ['Homologaciones', `${p}#homologaciones`],
    ['Sobre mí', `${p}#sobre-mi`],
    ['Preguntas', `${p}#preguntas`],
    ['Contacto', `${p}#contacto`],
  ];
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Logo />
        <nav className={`nav ${abierto ? 'abierta' : ''}`} aria-label="Principal">
          {enlaces.map(([t, h]) => (
            <a key={h} href={h} onClick={() => setAbierto(false)}>{t}</a>
          ))}
          <a className="boton boton--pequeno" href={waLink()} target="_blank" rel="noopener">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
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
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <Logo />
          <p className="pie__lema">«{NEGOCIO.lema}»</p>
          <p>
            {NEGOCIO.titular}
            <br />
            Ingeniero técnico industrial colegiado nº {NEGOCIO.colegiado}, {NEGOCIO.colegioCorto}
            <br />
            {NEGOCIO.ciudad}
          </p>
        </div>
        <div>
          <h3>Contacto</h3>
          <p>
            <a href={NEGOCIO.telefonoHref}><Phone size={15} aria-hidden="true" /> {NEGOCIO.telefono}</a>
            <br />
            <a href={waLink()} target="_blank" rel="noopener"><MessageCircle size={15} aria-hidden="true" /> WhatsApp</a>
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
