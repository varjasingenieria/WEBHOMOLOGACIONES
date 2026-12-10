// Envío del formulario de pedido al receptor de Google Apps Script (ver apps-script/LEEME.md).
// Las fotos se reducen en el navegador antes de subirlas: así el envío es rápido y cabe en el límite de Google.

const LADO_MAXIMO = 2000; // px
const CALIDAD_JPEG = 0.82;
const MAX_MEGAS_TOTAL = 40;

const aBase64 = (blob) => new Promise((ok, mal) => {
  const lector = new FileReader();
  lector.onload = () => ok(String(lector.result).split(',')[1]);
  lector.onerror = () => mal(lector.error);
  lector.readAsDataURL(blob);
});

async function reducirImagen(archivo) {
  try {
    const bitmap = await createImageBitmap(archivo);
    const escala = Math.min(1, LADO_MAXIMO / Math.max(bitmap.width, bitmap.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(bitmap.width * escala);
    lienzo.height = Math.round(bitmap.height * escala);
    lienzo.getContext('2d').drawImage(bitmap, 0, 0, lienzo.width, lienzo.height);
    bitmap.close?.();
    const blob = await new Promise((ok) => lienzo.toBlob(ok, 'image/jpeg', CALIDAD_JPEG));
    if (!blob || blob.size >= archivo.size) return archivo;
    return new File([blob], archivo.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return archivo; // formato que el navegador no sabe abrir: se manda tal cual
  }
}

/** Prepara los datos y archivos del formulario y los envía. Devuelve { ok, numero } o lanza un error. */
export async function enviarPedido(endpoint, formulario, alProgresar = () => {}) {
  const datos = new FormData(formulario);
  const campos = {};
  const entradas = [];
  for (const [clave, valor] of datos.entries()) {
    if (valor instanceof File) {
      if (valor.size > 0) entradas.push([clave, valor]);
    } else {
      campos[clave] = valor;
    }
  }

  const archivos = [];
  let bytes = 0;
  for (let i = 0; i < entradas.length; i += 1) {
    const [campo, original] = entradas[i];
    alProgresar(`Preparando archivos (${i + 1} de ${entradas.length})…`);
    const archivo = original.type.startsWith('image/') ? await reducirImagen(original) : original;
    bytes += archivo.size;
    if (bytes > MAX_MEGAS_TOTAL * 1048576) {
      throw new Error('Los archivos ocupan demasiado. Envía el pedido con menos fotos y mándame el resto por WhatsApp.');
    }
    archivos.push({ campo, nombre: archivo.name, tipo: archivo.type || 'application/octet-stream', base64: await aBase64(archivo) });
  }

  alProgresar('Enviando…');
  const respuesta = await fetch(endpoint, {
    method: 'POST',
    // text/plain evita la comprobación previa (CORS) que Google Apps Script no admite.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      ...campos,
      vehiculo_tipo: campos.categoria || campos.tipo_vehiculo || '',
      archivos,
    }),
  });
  const resultado = await respuesta.json();
  if (!resultado.ok) throw new Error(resultado.error || 'No se ha podido guardar el pedido.');
  return resultado;
}
