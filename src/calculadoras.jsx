import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Disc, BatteryCharging } from 'lucide-react';
import '@fontsource-variable/inter-tight';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';
import { BannerBorrador, Cabecera, Pie, WhatsAppFlotante } from './components/Comun';
import CalculadoraNeumaticos from './components/CalculadoraNeumaticos';
import CalculadoraCamper from './components/CalculadoraCamper';

function Calculadoras() {
  // El contenido se pinta después de cargar: hay que bajar a mano hasta el ancla (#neumaticos, #consumo-camper).
  useEffect(() => {
    const destino = window.location.hash && document.querySelector(window.location.hash);
    if (destino) destino.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <main>
      <section className="seccion seccion--primario calc-cabecera">
        <div className="contenedor">
          <p className="antetitulo antetitulo--claro">Herramientas gratuitas</p>
          <h1>Calculadoras para tu <em>vehículo</em></h1>
          <p className="entradilla">
            Comprueba si una medida de neumático es equivalente a la de tu ficha técnica y calcula qué batería necesita
            tu camper. Sin registro y sin guardar ningún dato: todo se calcula en tu navegador.
          </p>
          <nav className="calc-indice" aria-label="Calculadoras">
            <a href="#neumaticos"><Disc size={20} aria-hidden="true" /> Neumáticos equivalentes</a>
            <a href="#consumo-camper"><BatteryCharging size={20} aria-hidden="true" /> Consumo eléctrico camper</a>
          </nav>
        </div>
      </section>

      <section id="neumaticos" className="seccion seccion--calc">
        <div className="contenedor">
          <p className="antetitulo">Calculadora</p>
          <h2>Neumáticos <em>equivalentes</em></h2>
          <p className="entradilla">
            ¿Puedes montar otra medida sin homologar? Compara tu neumático con el que quieres poner. Se comprueban los
            criterios que mira la ITV: diámetro exterior dentro del ±3 %, índice de carga y código de velocidad iguales o
            superiores, la excepción de los neumáticos de invierno M+S y, si quieres, la carga por eje.
          </p>
          <CalculadoraNeumaticos />
          <div className="calc__info">
            <div>
              <h3>Cómo se lee la medida</h3>
              <p>
                En <strong>205/55 R16 91V</strong>: 205 es el ancho en milímetros; 55, el perfil (la altura del flanco
                es el 55 % del ancho); R, construcción radial; 16, el diámetro de la llanta en pulgadas; 91, el índice
                de carga (615 kg por rueda) y V, el código de velocidad (240 km/h).
              </p>
            </div>
            <div>
              <h3>Neumáticos de invierno M+S</h3>
              <p>
                Pueden llevar un código de velocidad inferior al de la ficha, con un mínimo de Q (160 km/h). En ese caso,
                tiene que haber una etiqueta con la velocidad máxima a la vista del conductor.
              </p>
            </div>
            <div>
              <h3>Además del neumático</h3>
              <p>
                Si cambias también la llanta, comprueba que el ancho de llanta es adecuado para el neumático, el bombeo
                (ET) y que la rueda no roce con la carrocería ni con la suspensión.
              </p>
            </div>
          </div>
          <p className="calc__aviso">
            Resultado orientativo. La decisión final la toma siempre la estación ITV.
          </p>
        </div>
      </section>

      <section id="consumo-camper" className="seccion seccion--gris seccion--calc">
        <div className="contenedor">
          <p className="antetitulo">Calculadora</p>
          <h2>Consumo eléctrico de tu <em>camper</em></h2>
          <p className="entradilla">
            Suma lo que consume al día cada equipo de tu furgoneta, separado por 12 V y 230 V, y calcula la capacidad
            de batería que necesitas según la tensión de la instalación, el tipo de batería, los días de autonomía y las
            pérdidas del inversor. Los valores de ejemplo son orientativos: cámbialos por los de tus equipos.
          </p>
          <CalculadoraCamper />
          <p className="calc__aviso">
            Resultado orientativo. No sustituye al cálculo de la instalación eléctrica.
          </p>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BannerBorrador />
    <Cabecera enInicio={false} />
    <Calculadoras />
    <Pie />
    <WhatsAppFlotante />
  </StrictMode>
);
