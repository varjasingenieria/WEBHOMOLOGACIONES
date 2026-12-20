# Pendientes antes de publicar

En la web, cada hueco aparece en amarillo como `[PENDIENTE: …]`. Para encontrarlos en el código, busca `PENDIENTE`.

## Datos que tiene que confirmar Alejandro (briefing, apartado 14)

- [ ] **NIF y domicilio fiscal** (aviso legal y privacidad). Urgente: sin ellos no se publica. Rellenar en `src/data/negocio.js` (`nif`, `domicilio`).
- [x] Dominio **homologavehiculos.es** comprado y conectado en Vercel (proyecto «homologavehiculo», se publica solo con cada cambio en GitHub). www.homologavehiculos.es es la dirección principal.
- [ ] Con el dominio ya fijado: `canonical`, Open Graph, sitemap.xml, robots.txt y `url` en los datos estructurados.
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

- [ ] Formulario: carpeta «Encargos online» y hoja de registro creadas en Google Drive; falta instalar el script (`apps-script/LEEME.md`) y pegar su URL en `ENDPOINT_PEDIDO` (`src/components/Pedido.jsx`).
- [ ] Política de privacidad: añadir Google (Drive, Hojas de cálculo y Gmail) como proveedor que guarda los pedidos. Para uso profesional, valorar Google Workspace, que incluye contrato de encargado del tratamiento.
- [ ] Elegir alojamiento y proveedores, y listarlos en la política de privacidad (encargados del tratamiento y transferencias internacionales).
- [ ] Plazos concretos de conservación de datos (privacidad).
- [ ] Enlace a las normas profesionales del COITI Jaén (aviso legal).
- [ ] Al publicar: quitar `noindex` de los HTML y el banner «BORRADOR» (`BannerBorrador` en `src/components/Comun.jsx`).
