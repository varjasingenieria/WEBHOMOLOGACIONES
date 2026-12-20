# Receptor de pedidos («Encargos online»)

El formulario de la web guarda cada pedido en Google Drive, en `VARJAS INGENIERIA › HOMOLOGACIONES › Encargos online`.
El script guarda siempre en la carpeta donde esté la hoja de registro: si algún día se mueve la carpeta, sigue funcionando.

- **Carpeta `Encargos online`**: una subcarpeta por pedido (`HV-2026-0001 · Nombre · Vehículo`) con sus fotos y PDF.
- **Hoja `Encargos online - registro`** (dentro de la carpeta): una fila por pedido, con los datos, el número de
  archivos, el enlace a su carpeta y una columna **Estado** (Nuevo, Revisando, Pendiente de pago, Pagado, En curso,
  Entregado, Descartado) para llevar el seguimiento.
- **Email de aviso** a la cuenta de Google con cada pedido nuevo. Al responder, contestas directamente al cliente.

Las fotos se reducen en el navegador del cliente (2000 px de lado) antes de subirlas. Así el envío es rápido y cabe
en el límite de Google (unos 50 MB por pedido).

## Instalación (una sola vez, unos 5 minutos)

1. Abre la hoja **Encargos online - registro** en Google Drive.
2. Menú **Extensiones › Apps Script**.
3. Borra lo que haya en el editor y pega todo el contenido de `apps-script/Codigo.gs`. Guarda (icono del disquete).
4. Arriba, elige la función **prepararHoja** y pulsa **Ejecutar**. Google pedirá permisos: acepta con la cuenta de
   Homologa Vehículos. Si sale «Google no ha verificado esta aplicación», pulsa *Configuración avanzada › Ir a…*:
   es tu propio script.
5. **Implementar › Nueva implementación** → tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pásasela a Claude, o pégala en
   `src/components/Pedido.jsx`, en `ENDPOINT_PEDIDO`.

Para comprobar que funciona, abre esa URL en el navegador: debe decir «Receptor de pedidos de Homologa Vehículos:
funcionando».

## Si cambias el script

Después de editar `Codigo.gs`: **Implementar › Gestionar implementaciones › editar (lápiz) › Versión: nueva versión**.
Así la URL no cambia.

## Privacidad

Los documentos (permisos de circulación, datos de contacto) quedan solo en tu Google Drive, sin compartir. Bórralos
cuando ya no hagan falta, según los plazos de conservación de la política de privacidad.
