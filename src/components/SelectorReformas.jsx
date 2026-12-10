import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import { VEHICULOS } from '../data/reformas';
import { waLink } from '../data/negocio';
import SiluetaVehiculo from './SiluetaVehiculo';
import IconoWhatsApp from './IconoWhatsApp';
import Pendiente from './Pendiente';
import { irA, reduceMovimiento } from '../lib/scrollSuave';

export default function SelectorReformas() {
  const [tipo, setTipo] = useState(null);
  const [elegidas, setElegidas] = useState([]);
  const panel = useRef(null);
  const vehiculo = VEHICULOS.find((v) => v.id === tipo);

  // Al elegir vehículo: las categorías entran en cascada y la página baja hasta ellas.
  useLayoutEffect(() => {
    if (!tipo) return undefined;
    const { top } = panel.current.getBoundingClientRect();
    if (top > window.innerHeight * 0.6) irA(panel.current, -90);
    if (reduceMovimiento()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.reformas__categoria', { y: 24, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' });
    }, panel);
    return () => ctx.revert();
  }, [tipo]);

  const elegirVehiculo = (id) => {
    if (id === tipo) return;
    setTipo(id);
    setElegidas([]);
  };

  const alternar = (r) => setElegidas((e) => (e.includes(r) ? e.filter((x) => x !== r) : [...e, r]));

  const mensaje = vehiculo
    ? `Hola Alejandro, quiero homologar en mi ${vehiculo.nombre.toLowerCase()}${elegidas.length ? `: ${elegidas.join(', ')}` : ' una reforma'}.`
    : '';

  const usarFormulario = () => {
    window.dispatchEvent(
      new CustomEvent('prefill-reforma', { detail: { vehiculo: vehiculo.nombre, reformas: elegidas } })
    );
    irA(document.getElementById('pedir'), -80);
  };

  return (
    <section id="homologaciones" className="seccion selector-reformas" aria-labelledby="reformas-titulo">
      <div className="contenedor">
        <p className="antetitulo">Homologaciones y reformas</p>
        <h2 id="reformas-titulo">¿Qué vehículo quieres <em>reformar</em>?</h2>
        <p className="entradilla">
          Elige tu vehículo y marca las reformas que llevas o quieres hacer. Te paso presupuesto sin compromiso.
        </p>

        <div className="vehiculos" role="group" aria-label="Tipo de vehículo">
          {VEHICULOS.map((v) => (
            <button
              key={v.id}
              type="button"
              className={`vehiculo ${v.id === tipo ? 'activo' : ''}`}
              aria-pressed={v.id === tipo}
              aria-controls="reformas-panel"
              onClick={() => elegirVehiculo(v.id)}
            >
              <SiluetaVehiculo tipo={v.id} />
              <span className="vehiculo__nombre">{v.nombre}</span>
            </button>
          ))}
        </div>

        <div id="reformas-panel" ref={panel} className="reformas" aria-live="polite">
          {vehiculo && (
            <>
              <div className="reformas__cabecera">
                <h3>Reformas para tu <em>{vehiculo.nombre.toLowerCase()}</em></h3>
                <Pendiente>confirmar que se ofrecen todas estas reformas</Pendiente>
              </div>
              <div className="reformas__rejilla">
                {vehiculo.categorias.map((c) => (
                  <div key={c.nombre} className="reformas__categoria">
                    <h4>{c.nombre}</h4>
                    <ul>
                      {c.reformas.map((r) => {
                        const marcada = elegidas.includes(r);
                        return (
                          <li key={r}>
                            <button
                              type="button"
                              className={`reforma ${marcada ? 'marcada' : ''}`}
                              aria-pressed={marcada}
                              onClick={() => alternar(r)}
                            >
                              <span className="reforma__check" aria-hidden="true">{marcada && <Check size={14} strokeWidth={3} />}</span>
                              {r}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="reformas__nota">¿No ves tu reforma? Escríbeme y lo miramos.</p>
              <div className="reformas__barra">
                <p>
                  {elegidas.length
                    ? `${elegidas.length} reforma${elegidas.length > 1 ? 's' : ''} seleccionada${elegidas.length > 1 ? 's' : ''}`
                    : 'Marca las reformas que te interesan'}
                </p>
                <div className="reformas__acciones">
                  <a className="boton" href={waLink(mensaje)} target="_blank" rel="noopener">
                    <IconoWhatsApp size={18} /> <span className="texto-largo">Pedir presupuesto</span><span className="texto-corto">Presupuesto</span>
                  </a>
                  <button type="button" className="boton boton--secundario" onClick={usarFormulario}>
                    <span className="texto-largo">Con el formulario</span><span className="texto-corto">Formulario</span> <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
