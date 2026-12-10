import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Car, CarFront, Caravan, Motorbike, ArrowRight, CheckCircle2 } from 'lucide-react';
import { VEHICULOS } from '../data/vehiculos';
import EsquemaVehiculo from './EsquemaVehiculo';
import Pendiente from './Pendiente';
import { irA, reduceMovimiento } from '../lib/scrollSuave';

gsap.registerPlugin(ScrollTrigger);

const ICONOS = { turismo: Car, todoterreno: CarFront, furgoneta: Caravan, moto: Motorbike };

// Desde dónde "entra" cada pieza antes de ensamblarse.
const DESPIECE = {
  ruedas: { y: 45 },
  luces: { y: -45 },
  enganche: { x: -45 },
  suspension: { y: -55 },
  estriberas: { y: 30 },
  defensa: { x: 45 },
  interior: { y: -60 },
  plazas: { y: -60 },
};

export default function HomologacionPorPiezas() {
  const [tipo, setTipo] = useState('furgoneta');
  const [activa, setActiva] = useState(0);
  const escenario = useRef(null);
  const saltarAlInicio = useRef(false);
  const [sinAnimacion] = useState(reduceMovimiento);
  const vehiculo = VEHICULOS.find((v) => v.id === tipo);
  const partes = vehiculo.partes;

  // Pin + scrub: el esquema queda fijo y las piezas se ensamblan según bajas.
  useLayoutEffect(() => {
    if (sinAnimacion) return undefined;
    const ctx = gsap.context(() => {
      partes.forEach((p) =>
        gsap.set(`[data-pieza="${p.pieza}"]`, { ...DESPIECE[p.pieza], opacity: 0.1 })
      );
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: escenario.current,
          start: 'top top',
          end: () => `+=${partes.length * window.innerHeight * 0.85}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(partes.length - 1, Math.floor(self.progress * partes.length));
            setActiva((prev) => (prev === i ? prev : i));
          },
        },
      });
      partes.forEach((p, i) => {
        tl.to(
          `[data-pieza="${p.pieza}"]`,
          { x: 0, y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
          i
        );
      });
      tl.to({}, { duration: 0.4 });

      if (saltarAlInicio.current) {
        saltarAlInicio.current = false;
        ScrollTrigger.refresh();
        irA(tl.scrollTrigger.start + 2);
      }
    }, escenario);
    return () => ctx.revert();
  }, [tipo, sinAnimacion, partes]);

  // Resalta en el esquema la pieza de la tarjeta activa.
  useLayoutEffect(() => {
    const nodos = escenario.current?.querySelectorAll('.esquema [data-pieza]') ?? [];
    nodos.forEach((n) =>
      n.classList.toggle('resaltada', !sinAnimacion && n.dataset.pieza === partes[activa]?.pieza)
    );
  }, [activa, partes, sinAnimacion, tipo]);

  const cambiarTipo = (id) => {
    if (id === tipo) return;
    saltarAlInicio.current = true;
    setActiva(0);
    setTipo(id);
  };

  return (
    <section id="homologaciones" className="piezas" aria-labelledby="piezas-titulo">
      <div ref={escenario} className={`piezas__escenario ${sinAnimacion ? 'estatico' : ''}`}>
        <div className="contenedor piezas__cabecera">
          <div>
            <p className="antetitulo">Homologaciones y reformas</p>
            <h2 id="piezas-titulo">¿Qué quieres <em>reformar</em>?</h2>
          </div>
          <div className="selector" role="tablist" aria-label="Tipo de vehículo">
            {VEHICULOS.map((v) => {
              const Icono = ICONOS[v.id];
              return (
                <button
                  key={v.id}
                  role="tab"
                  aria-selected={v.id === tipo}
                  className={`selector__boton ${v.id === tipo ? 'activo' : ''} ${v.confirmado ? '' : 'sin-confirmar'}`}
                  onClick={() => cambiarTipo(v.id)}
                >
                  <Icono size={18} strokeWidth={1.75} aria-hidden="true" />
                  {v.nombre}
                </button>
              );
            })}
          </div>
        </div>

        {!vehiculo.confirmado && (
          <div className="contenedor">
            <Pendiente>confirmar si se ofrecen fichas y reformas de motos</Pendiente>
          </div>
        )}

        <div className="contenedor piezas__cuerpo">
          <div className="piezas__esquema">
            <EsquemaVehiculo tipo={tipo} />
            <ol className="piezas__progreso" aria-hidden="true">
              {partes.map((p, i) => (
                <li key={p.titulo} className={i <= activa ? 'hecho' : ''} />
              ))}
            </ol>
          </div>

          <div className="piezas__tarjetas">
            {partes.map((p, i) => (
              <article
                key={`${tipo}-${p.titulo}`}
                className={`tarjeta-pieza ${sinAnimacion || i === activa ? 'visible' : ''}`}
                aria-hidden={!sinAnimacion && i !== activa}
              >
                <span className="tarjeta-pieza__num">
                  {String(i + 1).padStart(2, '0')} / {String(partes.length).padStart(2, '0')}
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                {p.confirmada ? (
                  <p className="etiqueta-ok">
                    <CheckCircle2 size={16} aria-hidden="true" /> Disponible
                  </p>
                ) : (
                  <Pendiente>
                    confirmar si se ofrece esta reforma{p.nota ? ` (${p.nota})` : ''}
                  </Pendiente>
                )}
              </article>
            ))}
            <a href="#contacto" className="boton boton--secundario piezas__cta">
              Pide presupuesto de tu reforma <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
