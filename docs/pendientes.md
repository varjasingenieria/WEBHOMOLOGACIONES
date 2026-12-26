# Pendientes antes de publicar

Si falta un dato, la web lo muestra en amarillo como `[PENDIENTE: …]`.

## Datos que tiene que confirmar Alejandro (briefing, apartado 14)

- [x] **Domicilio** (aviso legal y privacidad): confirmado y autorizada su publicación, solo en los textos legales.
- [x] **NIF** (aviso legal y privacidad): añadido por Alejandro en `src/data/negocio.js`.
- [x] Duplicados de ficha técnica: no se ofrecen (decisión de Alejandro)
- [x] Servicio urgente (solo fichas reducidas): 2 horas desde la documentación completa y el pago, 75 € + IVA (90,75 €).
- [x] El suplemento urgente (25 €) es más IVA (confirmado por Alejandro).
- [ ] Ficha reducida de un técnico competente: confirmar en el BOE (RD 750/2010) si exige revisión física del vehículo y cómo encaja con el trabajo a distancia.
- [x] Dominio **homologavehiculos.es** comprado y conectado en Vercel (proyecto «homologavehiculo», se publica solo con cada cambio en GitHub). www.homologavehiculos.es es la dirección principal.
- [x] `canonical`, Open Graph, sitemap.xml, robots.txt y `url` en los datos estructurados.
- [ ] Alojamiento: el plan gratuito (Hobby) de Vercel es solo para uso no comercial. Antes de abrir al público, pasar a Vercel Pro o mover a un alojamiento gratuito que admita uso comercial (Netlify, Cloudflare Pages).
- [x] Precio publicado: 50 € + IVA (60,50 €). Profesionales: descuentos por WhatsApp, sin tabla en la web.
- [x] Forma de pago: solo transferencia bancaria, antes de empezar el trabajo (confirmado). El IBAN no se publica en la web.
- [x] Motos, clásicos y otras categorías: sí.
- [x] Garantías confirmadas: si la ITV pide cambios en la ficha, se corrigen sin coste; si el vehículo no es apto, se avisa antes y no se paga.
- [x] Zona: reformas en toda España, sin ver el vehículo en persona. La web no dice de dónde es Alejandro.
- [x] Reformas del selector confirmadas por Alejandro (`src/data/reformas.js`).
- [x] Nuevos servicios en el menú Homologaciones: homologación individual o unitaria y coches históricos (sin precio ni plazo publicados).
- [x] Plazos: ficha reducida, respuesta en menos de 12 h; reformas, de 10 a 12 días según el laboratorio.
- [ ] Ficha de Google Business.

## Material que falta

- [x] Vídeos de fondo del hero: escritorio `public/video/hero.mp4` (horizontal) y móvil `public/video/hero-movil.mp4` (vertical: coche por fuera y después el volante, en bucle), con sus pósteres. Comprobar que la licencia del vídeo permite usarlo en una web comercial.
- [ ] Logotipo de **Homologa Vehículos** (lo pasará Alejandro). Ahora hay un «HV» provisional hecho con texto, también en el favicon.
- [ ] Fotos de coches reales.

## Técnico y legal

- [x] Formulario conectado: script instalado como proyecto independiente (`apps-script/LEEME.md`) y su URL en `ENDPOINT_PEDIDO` (`src/components/Pedido.jsx`).
- [ ] Probar un pedido real desde la web y comprobar la fila, la carpeta y el email de aviso.
- [x] Política de privacidad: Google y Vercel como proveedores. Para uso profesional, valorar Google Workspace, que incluye contrato de encargado del tratamiento.
- [x] Proveedores y transferencias internacionales en la política de privacidad.
- [x] Plazos de conservación: consultas sin encargo 1 año; encargos y facturas 6 años. Borrar a mano las carpetas de Drive cuando venzan.
- [ ] Opcional: enlace a las normas profesionales del COITI Jaén (el aviso legal ya dice dónde consultarlas).
- [x] Publicada sin `noindex` ni banner «BORRADOR».
