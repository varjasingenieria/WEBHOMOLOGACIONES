# Pendientes antes de publicar

En la web, cada hueco aparece en amarillo como `[PENDIENTE: …]`. Para encontrarlos en el código, busca `PENDIENTE`.

## Datos que tiene que confirmar Alejandro (briefing, apartado 14)

- [ ] **NIF y domicilio fiscal** (aviso legal y privacidad). Urgente: sin ellos no se publica. Rellenar en `src/data/negocio.js` (`nif`, `domicilio`).
- [ ] Dominio definitivo (propuesto: mifichareducida.es) y compra. Después: `canonical`, Open Graph y `url` en los datos estructurados.
- [ ] Foto profesional → `public/img/` y `FOTO_ALEJANDRO` en `src/data/negocio.js`.
- [ ] ¿Se publica el precio de la ficha (50 € + IVA)?
- [x] Forma de pago: solo transferencia bancaria, antes de empezar el trabajo (confirmado). El IBAN no se publica en la web.
- [ ] ¿Motos, clásicos y otras categorías?
- [ ] Zona en la que se hacen reformas. La web no debe decir de dónde es Alejandro (decisión suya): solo «toda España» para fichas.
- [ ] Qué reformas se anuncian además de camperización, estriberas y enganche. En la sección interactiva aparecen en amarillo: neumáticos y llantas, suspensión, defensas y accesorios 4×4, cambio de plazas, iluminación (esta última **no está** en el briefing) y la pestaña Moto entera. Si no se confirman, se quitan de `src/data/vehiculos.js`.
- [ ] Horario o compromiso de respuesta («menos de 12 h»).
- [ ] Ficha de Google Business.

## Material que falta

- [ ] Vídeo de fondo del hero (coches reales, bucle, sin sonido, ligero) → `public/video/hero.mp4` + póster, y rutas en `HERO_VIDEO`.
- [ ] Archivos del logo (carpeta `LOGO`): ahora hay un monograma «AV» provisional hecho con texto. Ojo: el logo actual es verde #217346 y la web usa la nueva paleta (Dark Teal): decidir si se adapta el logo a la paleta.
- [ ] Fotos de coches reales.

## Técnico y legal

- [ ] Conectar el formulario (con archivos adjuntos) para que llegue a varjasingenieria@gmail.com sin dejar documentos en sitios públicos (`ENDPOINT_FORMULARIO` en `src/components/Contacto.jsx`).
- [ ] Elegir alojamiento y proveedores, y listarlos en la política de privacidad (encargados del tratamiento y transferencias internacionales).
- [ ] Plazos concretos de conservación de datos (privacidad).
- [ ] Enlace a las normas profesionales del COITI Jaén (aviso legal).
- [ ] Al publicar: quitar `noindex` de los HTML y el banner «BORRADOR» (`BannerBorrador` en `src/components/Comun.jsx`).
