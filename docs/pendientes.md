# Pendientes antes de publicar

En la web, cada hueco aparece en amarillo como `[PENDIENTE: …]`. Para encontrarlos en el código, busca `PENDIENTE`.

## Datos que tiene que confirmar Alejandro (briefing, apartado 14)

- [ ] **NIF y domicilio fiscal** (aviso legal y privacidad). Urgente: sin ellos no se publica. Rellenar en `src/data/negocio.js` (`nif`, `domicilio`).
- [ ] Dominio definitivo y compra. La marca es **Homologa Vehículos**: valorar un dominio con ese nombre en lugar de mifichareducida.es. Después: `canonical`, Open Graph y `url` en los datos estructurados.
- [x] Precio publicado: 50 € + IVA (60,50 €). Profesionales: descuentos por WhatsApp, sin tabla en la web.
- [x] Forma de pago: solo transferencia bancaria, antes de empezar el trabajo (confirmado). El IBAN no se publica en la web.
- [x] Motos, clásicos y otras categorías: sí.
- [x] Garantías confirmadas: si la ITV pide cambios en la ficha, se corrigen sin coste; si el vehículo no es apto, se avisa antes y no se paga.
- [ ] Zona en la que se hacen reformas. La web no debe decir de dónde es Alejandro (decisión suya): solo «toda España» para fichas.
- [ ] Confirmar que se ofrecen **todas** las reformas del selector de homologaciones (moto, coche, furgoneta, camper y camión), en `src/data/reformas.js`. Las que no se ofrezcan se borran de esa lista.
- [x] Plazos: ficha reducida, respuesta en menos de 12 h; reformas, de 10 a 12 días según el laboratorio.
- [ ] Ficha de Google Business.

## Material que falta

- [x] Vídeo de fondo del hero (`public/video/hero.mp4`, 720p sin sonido, y póster `hero.jpg`). Comprobar que la licencia del vídeo permite usarlo en una web comercial.
- [ ] Logotipo de **Homologa Vehículos** (lo pasará Alejandro). Ahora hay un «HV» provisional hecho con texto, también en el favicon.
- [ ] Fotos de coches reales.

## Técnico y legal

- [ ] Conectar el formulario (con archivos adjuntos) para que llegue a varjasingenieria@gmail.com sin dejar documentos en sitios públicos (`ENDPOINT_PEDIDO` en `src/components/Pedido.jsx`).
- [ ] Elegir alojamiento y proveedores, y listarlos en la política de privacidad (encargados del tratamiento y transferencias internacionales).
- [ ] Plazos concretos de conservación de datos (privacidad).
- [ ] Enlace a las normas profesionales del COITI Jaén (aviso legal).
- [ ] Al publicar: quitar `noindex` de los HTML y el banner «BORRADOR» (`BannerBorrador` en `src/components/Comun.jsx`).
