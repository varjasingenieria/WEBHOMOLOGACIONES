import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter-tight';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';
import { NEGOCIO } from './data/negocio';
import { Cabecera, Pie, WhatsAppFlotante } from './components/Comun';
import Pendiente from './components/Pendiente';

const Nif = () => (NEGOCIO.nif ? NEGOCIO.nif : <Pendiente>NIF</Pendiente>);
const Domicilio = () => (NEGOCIO.domicilio ? NEGOCIO.domicilio : <Pendiente>domicilio fiscal</Pendiente>);

function DatosTitular() {
  return (
    <ul>
      <li><strong>Titular:</strong> {NEGOCIO.titular} (nombre comercial: {NEGOCIO.marca})</li>
      <li><strong>NIF:</strong> <Nif /></li>
      <li><strong>Domicilio:</strong> <Domicilio /></li>
      <li><strong>Email:</strong> <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a></li>
      <li><strong>Teléfono / WhatsApp:</strong> {NEGOCIO.telefono}</li>
    </ul>
  );
}

function AvisoLegal() {
  return (
    <>
      <h1>Aviso legal</h1>
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), se informa de los datos del titular de esta web:
      </p>
      <DatosTitular />
      <h2>2. Datos profesionales</h2>
      <ul>
        <li><strong>Profesión:</strong> Ingeniero Técnico Industrial, especialidad Mecánica.</li>
        <li><strong>Título:</strong> expedido en España.</li>
        <li><strong>Colegio profesional:</strong> {NEGOCIO.colegio}.</li>
        <li><strong>Número de colegiado:</strong> {NEGOCIO.colegiado}.</li>
        <li>
          <strong>Normas profesionales aplicables:</strong> las del Colegio, que puede consultar en el propio Colegio.
        </li>
      </ul>
      <h2>3. Objeto y legislación</h2>
      <p>
        Esta web informa sobre los servicios de ingeniería del titular: fichas técnicas reducidas para la
        matriculación de vehículos y proyectos de reforma de vehículos, y permite contactar con él. Se rige por la
        legislación española y, en particular, por:
      </p>
      <ul>
        <li>la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico;</li>
        <li>el Reglamento (UE) 2016/679, General de Protección de Datos;</li>
        <li>la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales;</li>
        <li>el Real Decreto 750/2010, sobre homologación de vehículos;</li>
        <li>el Real Decreto 866/2010, sobre reformas de vehículos.</li>
      </ul>
      <h2>4. Uso y acceso</h2>
      <p>
        El acceso a la web es gratuito e implica la aceptación de este aviso legal. Visitar la web no inicia por sí solo
        una relación comercial con el titular. El usuario se compromete a usarla de forma adecuada y a no emplear sus
        contenidos para actividades ilícitas.
      </p>
      <h2>5. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el diseño, el código, las marcas, las imágenes y demás contenidos de esta web pertenecen al titular
        o se usan con autorización. No se permite reproducirlos, distribuirlos, comunicarlos ni transformarlos, ni
        siquiera citando la fuente, sin su consentimiento por escrito.
      </p>
      <h2>6. Reserva de derechos</h2>
      <p>
        El titular puede corregir, modificar o eliminar en cualquier momento y sin previo aviso el diseño, los
        contenidos, los servicios anunciados o las condiciones de uso de la web, así como suspenderla o interrumpirla.
      </p>
      <h2>7. Exclusión de garantías y responsabilidad</h2>
      <p>
        La información de esta web es orientativa. La inspección de los vehículos la realizan las estaciones ITV, por lo
        que su resultado no depende del titular. En la medida que permita la ley, el titular no responde de los daños
        derivados de:
      </p>
      <ul>
        <li>la falta de disponibilidad o de continuidad de la web;</li>
        <li>virus u otros programas dañinos, pese a las medidas para evitarlos;</li>
        <li>el uso negligente o ilícito de la web, o contrario a este aviso legal;</li>
        <li>errores u omisiones en los contenidos, que se corregirán en cuanto se conozcan.</li>
      </ul>
      <p>Nada de lo anterior limita los derechos que la ley reconoce a los consumidores.</p>
      <h2>8. Enlaces</h2>
      <p>
        La web puede incluir enlaces a páginas de terceros, como WhatsApp o LinkedIn. El titular no controla sus
        contenidos ni responde de ellos. Si tienes conocimiento de que alguno es ilícito o inadecuado, avisa a{' '}
        <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a> para retirarlo.
      </p>
      <p>
        Se puede enlazar a la página de inicio sin autorización previa. Para cualquier otro enlace hace falta permiso
        por escrito. No está permitido mostrar la web dentro de marcos (frames), ni dar a entender que el titular
        respalda la página que enlaza.
      </p>
      <h2>9. Legislación aplicable y jurisdicción</h2>
      <p>
        Este aviso legal se rige por la legislación española. Si eres consumidor, serán competentes los juzgados y
        tribunales que señale la ley, como los de tu domicilio. En los demás casos, las partes se someten a los juzgados
        y tribunales de Jaén.
      </p>
      <p>Última versión: 26 de diciembre de 2026.</p>
    </>
  );
}

function Privacidad() {
  return (
    <>
      <h1>Política de privacidad</h1>
      <h2>1. Responsable del tratamiento</h2>
      <DatosTitular />
      <h2>2. Qué datos trato y para qué</h2>
      <p>Trato los datos que me facilitas por el formulario, WhatsApp, email o teléfono para:</p>
      <ul>
        <li>atender tu consulta o tu solicitud de presupuesto;</li>
        <li>prestarte el servicio contratado (ficha técnica reducida o proyecto de reforma);</li>
        <li>cumplir las obligaciones legales, como la facturación.</li>
      </ul>
      <p>
        Para hacer la ficha o el proyecto necesito documentos que contienen datos personales, como el permiso de
        circulación y, en algunos casos, el DNI. Los uso solo para el servicio que me pides y no los publico en ningún
        sitio.
      </p>
      <h2>3. Base legal</h2>
      <ul>
        <li>Tu consentimiento, cuando me escribes o envías el formulario.</li>
        <li>La ejecución del servicio que contratas o las medidas previas a contratarlo, como el presupuesto.</li>
        <li>El cumplimiento de obligaciones legales (por ejemplo, fiscales).</li>
      </ul>
      <h2>4. Cuánto tiempo conservo los datos</h2>
      <ul>
        <li>Consultas y presupuestos que no acaben en un encargo: un año como máximo.</li>
        <li>Encargos, su documentación y sus facturas: seis años desde que termina el servicio.</li>
      </ul>
      <p>Pasados esos plazos, los datos se eliminan, salvo que una ley obligue a conservarlos más tiempo.</p>
      <h2>5. A quién se comunican</h2>
      <ul>
        <li>A la estación ITV que elijas, para que revise la documentación de tu vehículo.</li>
        <li>A las administraciones públicas, cuando lo exija la ley.</li>
        <li>
          A los proveedores que dan soporte técnico, como encargados del tratamiento: Vercel (alojamiento de la web) y
          Google (recepción del formulario, almacenamiento de los pedidos y correo).
        </li>
        <li>Si me escribes por WhatsApp, el mensaje lo trata además WhatsApp (Meta) según su propia política.</li>
      </ul>
      <p>
        Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las garantías que exige el
        Reglamento General de Protección de Datos, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas
        contractuales tipo.
      </p>
      <h2>6. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y
        portabilidad, y retirar tu consentimiento en cualquier momento, escribiendo a{' '}
        <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a>. Si crees que no se han respetado tus derechos, puedes
        reclamar ante la Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).
      </p>
    </>
  );
}

function Cookies() {
  return (
    <>
      <h1>Política de cookies</h1>
      <p>
        Esta web no utiliza cookies propias ni de terceros con fines analíticos, publicitarios o de seguimiento, y no
        carga recursos de servidores externos (las fuentes tipográficas se sirven desde la propia web). Por eso no
        muestra un banner de cookies.
      </p>
      <p>
        Si en el futuro se añade alguna herramienta que use cookies no necesarias (por ejemplo, de analítica), se
        actualizará esta política y se pedirá tu consentimiento antes de instalarlas, con la opción de rechazarlas.
      </p>
      <p>
        Los enlaces a WhatsApp, LinkedIn o la web de la AEPD te llevan a servicios externos, que tienen sus propias
        políticas de cookies.
      </p>
    </>
  );
}

const PAGINAS = { 'aviso-legal': AvisoLegal, privacidad: Privacidad, cookies: Cookies };
const raiz = document.getElementById('root');
const Pagina = PAGINAS[raiz.dataset.page];

createRoot(raiz).render(
  <StrictMode>
    <Cabecera enInicio={false} />
    <main className="seccion">
      <article className="contenedor contenedor--estrecho legal">
        <Pagina />
      </article>
    </main>
    <Pie />
    <WhatsAppFlotante />
  </StrictMode>
);
