import { useState } from 'react';
import { MessageCircle, Phone, Mail, Upload, Clock } from 'lucide-react';
import { NEGOCIO, waLink } from '../data/negocio';
import Pendiente from './Pendiente';

// PENDIENTE: dirección del servicio que recibirá los envíos y los mandará a varjasingenieria@gmail.com.
// Debe admitir archivos adjuntos y no dejar los documentos en un sitio público. Mientras sea null, el formulario no envía nada.
const ENDPOINT_FORMULARIO = null;

export default function Contacto() {
  const [aviso, setAviso] = useState('');

  const enviar = (e) => {
    e.preventDefault();
    if (!ENDPOINT_FORMULARIO) {
      setAviso('El formulario todavía no está conectado. Mientras tanto, envíame la documentación por WhatsApp o email.');
    }
  };

  return (
    <section id="contacto" className="seccion seccion--primario">
      <div className="contenedor contacto">
        <div className="contacto__info">
          <p className="antetitulo antetitulo--claro">Contacto</p>
          <h2>Pide tu ficha reducida o el <em>presupuesto</em> de tu reforma</h2>
          <p>La forma más rápida es WhatsApp: mándame la documentación y me pongo con ello.</p>
          <p className="contacto__respuesta">
            <Clock size={18} aria-hidden="true" /> Te respondo en menos de 12 h.{' '}
            <Pendiente>confirmar horario o compromiso de respuesta</Pendiente>
          </p>
          <ul className="contacto__canales">
            <li><a href={waLink()} target="_blank" rel="noopener"><MessageCircle aria-hidden="true" /> WhatsApp · {NEGOCIO.telefono}</a></li>
            <li><a href={NEGOCIO.telefonoHref}><Phone aria-hidden="true" /> Llamar · {NEGOCIO.telefono}</a></li>
            <li><a href={`mailto:${NEGOCIO.email}`}><Mail aria-hidden="true" /> {NEGOCIO.email}</a></li>
          </ul>
        </div>

        <form className="formulario" onSubmit={enviar}>
          {!ENDPOINT_FORMULARIO && (
            <Pendiente bloque>
              conectar el envío del formulario (con archivos adjuntos) a {NEGOCIO.email}
            </Pendiente>
          )}
          <div className="campos-2">
            <label>Nombre<input name="nombre" autoComplete="name" required /></label>
            <label>Teléfono<input name="telefono" type="tel" autoComplete="tel" required /></label>
          </div>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <div className="campos-2">
            <label>
              Eres…
              <select name="tipo" required defaultValue="">
                <option value="" disabled>Elige una opción</option>
                <option>Particular</option>
                <option>Compraventa / importador</option>
                <option>Gestoría</option>
                <option>Taller</option>
              </select>
            </label>
            <label>
              Servicio
              <select name="servicio" required defaultValue="">
                <option value="" disabled>Elige una opción</option>
                <option>Ficha reducida</option>
                <option>Homologación / reforma</option>
                <option>Otra consulta</option>
              </select>
            </label>
          </div>
          <label>Marca y modelo<input name="vehiculo" placeholder="Ej.: Volkswagen Transporter" /></label>
          <label>Mensaje<textarea name="mensaje" rows="4" /></label>
          <label className="archivos">
            <Upload size={20} aria-hidden="true" />
            <span>Adjunta el permiso de circulación y fotos del vehículo (opcional)</span>
            <input name="archivos" type="file" multiple accept="image/*,.pdf" />
          </label>
          <label className="check">
            <input type="checkbox" name="privacidad" required />
            <span>
              He leído y acepto la <a href="/privacidad/" target="_blank">política de privacidad</a>.
            </span>
          </label>
          <button className="boton boton--grande" type="submit">Enviar</button>
          {aviso && <p className="formulario__aviso" role="status">{aviso}</p>}
        </form>
      </div>
    </section>
  );
}
