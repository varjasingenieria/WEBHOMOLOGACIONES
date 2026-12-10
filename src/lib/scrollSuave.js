import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export const reduceMovimiento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lenis sincronizado con el reloj de GSAP para que ScrollTrigger y el scroll suave vayan a la vez.
export function iniciarScrollSuave() {
  if (lenis || reduceMovimiento()) return lenis;
  lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((tiempo) => lenis.raf(tiempo * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function irA(destino, offset = 0) {
  if (lenis) lenis.scrollTo(destino, { offset });
  else if (typeof destino === 'number') window.scrollTo({ top: destino + offset });
  else destino.scrollIntoView({ block: 'start' });
}

// Para el scroll suave mientras hay un modal abierto (y lo reanuda al cerrarlo).
export function bloquearScroll(bloquear) {
  if (!lenis) return;
  if (bloquear) lenis.stop();
  else lenis.start();
}
