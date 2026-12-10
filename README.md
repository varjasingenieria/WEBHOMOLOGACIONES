# Web de Homologa Vehículos

Fichas técnicas reducidas y homologaciones de vehículos. El briefing del negocio (`docs/briefing.md`) se guarda fuera del repositorio mientras sea público. Lo que falta por confirmar, en [`docs/pendientes.md`](docs/pendientes.md).

**Estado: borrador.** Lo marcado en amarillo en la web está pendiente de confirmar. No publicar hasta completarlo.

## Tecnología

Vite + React, GSAP con ScrollTrigger (animaciones al hacer scroll), Lenis (scroll suave), lucide-react (iconos) y simple-icons (logo de WhatsApp). Paleta: Dark Teal #0F4C5C (primario), Soft Apricot #FFDAB9 (secundario), Golden Apricot #E78C3C (acento), Onyx #151615 y Platinum #E9EDF0. Tipografías Inter Tight + Instrument Serif cursiva, alojadas en la propia web (sin llamadas a Google).

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera la web estática en dist/
```

## Estructura

```
index.html, aviso-legal/, privacidad/, cookies/   Páginas (HTML de entrada)
src/data/negocio.js       Datos del negocio (teléfono, NIF, foto, vídeo…). Lo que vale null sale como [PENDIENTE]
src/data/reformas.js      Reformas por tipo de vehículo (selector de homologaciones)
src/components/           Secciones de la web
src/legal.jsx             Aviso legal, privacidad y cookies
apps-script/              Receptor del formulario en Google Drive (Encargos online). Ver apps-script/LEEME.md
src/calculadoras.jsx      Página /calculadoras/: neumáticos equivalentes y consumo camper (src/data/neumaticos.js)
public/                   Archivos estáticos (favicon, vídeo del hero; aquí irán fotos y logo)
diseno/ contenido/ assets/ docs/   Material de trabajo
```
