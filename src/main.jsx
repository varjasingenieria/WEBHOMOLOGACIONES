import { StrictMode, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@fontsource-variable/inter-tight';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';
import { NEGOCIO } from './data/negocio';
import { iniciarScrollSuave, reduceMovimiento } from './lib/scrollSuave';
import { BannerBorrador, Cabecera, Pie, WhatsAppFlotante } from './components/Comun';
import { Hero, Ventajas, FichaReducida, ProcesoHomologacion, SobreMi, Preguntas } from './components/Secciones';
import HomologacionPorPiezas from './components/HomologacionPorPiezas';
import Contacto from './components/Contacto';

gsap.registerPlugin(ScrollTrigger);

// Datos estructurados. PENDIENTE: añadir "url" cuando el dominio esté comprado.
const negocioSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: NEGOCIO.marca,
  description: 'Fichas técnicas reducidas para matricular vehículos importados y proyectos de reforma (homologaciones) de vehículos.',
  telephone: '+34636699032',
  email: NEGOCIO.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Jaén', addressRegion: 'Andalucía', addressCountry: 'ES' },
  areaServed: [
    { '@type': 'Country', name: 'España' },
    { '@type': 'AdministrativeArea', name: 'Provincia de Jaén' },
  ],
  founder: { '@type': 'Person', name: NEGOCIO.titular, jobTitle: 'Ingeniero Técnico Industrial' },
};

function App() {
  useLayoutEffect(() => {
    iniciarScrollSuave();
    if (reduceMovimiento()) return undefined;
    // Entrada suave de tarjetas al llegar a ellas (scroll normal, sin pin).
    const ctx = gsap.context(() => {
      gsap.set('.aparece', { y: 40, opacity: 0 });
      ScrollTrigger.batch('.aparece', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' }),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <BannerBorrador />
      <Cabecera />
      <main>
        <Hero />
        <Ventajas />
        <FichaReducida />
        <HomologacionPorPiezas />
        <ProcesoHomologacion />
        <SobreMi />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
      <WhatsAppFlotante />
      <script type="application/ld+json">{JSON.stringify(negocioSchema)}</script>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
