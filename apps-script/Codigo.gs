/**
 * Homologa Vehículos · Receptor del formulario de pedidos de la web.
 *
 * Va pegado en la hoja «Encargos online - registro» (Extensiones › Apps Script).
 * Cada pedido:
 *   1. crea una subcarpeta en «Encargos online» con las fotos y documentos,
 *   2. añade una fila a la hoja con los datos y el enlace a esa carpeta,
 *   3. te manda un email de aviso.
 *
 * Instrucciones de instalación: apps-script/LEEME.md
 */

const CONFIG = {
  avisoPorEmail: true,           // email de aviso con cada pedido nuevo
  maxArchivos: 25,
  maxMegasTotal: 45,             // límite de Google: unos 50 MB por envío
  tiposPermitidos: /^(image\/|application\/pdf$)/,
};

const CAMPOS = [
  'servicio', 'nombre', 'telefono', 'email', 'tipo_cliente', 'cif', 'vehiculo_tipo', 'vehiculo',
  'pais', 'enganche', 'neumaticos_iguales', 'reformas', 'provincia_itv', 'estacion_itv',
];

/** Para comprobar en el navegador que la URL funciona. */
function doGet() {
  return ContentService.createTextOutput('Receptor de pedidos de Homologa Vehículos: funcionando.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const datos = JSON.parse(e.postData.contents);

    // Campo trampa: los humanos no lo ven; si viene relleno, es un robot. Se responde «ok» sin guardar nada.
    if (datos.web_url) return responder({ ok: true, numero: '—' });
    if (!datos.nombre || !datos.telefono || !datos.servicio) throw new Error('Faltan datos obligatorios.');

    const archivos = Array.isArray(datos.archivos) ? datos.archivos : [];
    if (archivos.length > CONFIG.maxArchivos) throw new Error('Demasiados archivos.');
    const megas = archivos.reduce((s, a) => s + (a.base64 || '').length * 0.75, 0) / 1048576;
    if (megas > CONFIG.maxMegasTotal) throw new Error('Los archivos ocupan demasiado.');

    lock.waitLock(30000);
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheets()[0];
    const numero = 'HV-' + new Date().getFullYear() + '-' + String(hoja.getLastRow()).padStart(4, '0');

    // Subcarpeta del pedido dentro de la carpeta donde está esta hoja («Encargos online»).
    const raiz = DriveApp.getFileById(libro.getId()).getParents().next();
    const carpeta = raiz.createFolder([numero, datos.nombre, datos.vehiculo].filter(Boolean).map(limpiarNombre).join(' · '));

    let guardados = 0;
    archivos.forEach((a, i) => {
      if (!a.base64 || !CONFIG.tiposPermitidos.test(a.tipo || '')) return;
      const nombre = limpiarNombre((a.campo || 'archivo') + ' ' + (i + 1) + ' - ' + (a.nombre || 'sin nombre'));
      carpeta.createFile(Utilities.newBlob(Utilities.base64Decode(a.base64), a.tipo, nombre));
      guardados += 1;
    });

    const fila = [
      numero, new Date(), 'Nuevo', datos.servicio, datos.nombre, datos.telefono, datos.email, datos.tipo_cliente,
      datos.cif, datos.vehiculo_tipo, datos.vehiculo, datos.pais, datos.enganche, datos.neumaticos_iguales,
      datos.reformas, datos.provincia_itv, datos.estacion_itv, guardados, carpeta.getUrl(), '',
    ].map(celda);
    hoja.appendRow(fila);
    SpreadsheetApp.flush();
    lock.releaseLock();

    if (CONFIG.avisoPorEmail) avisar(numero, datos, guardados, carpeta.getUrl(), libro.getUrl());
    return responder({ ok: true, numero: numero });
  } catch (err) {
    try { lock.releaseLock(); } catch (ignorado) { /* no había bloqueo */ }
    console.error(err);
    return responder({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function avisar(numero, datos, guardados, urlCarpeta, urlHoja) {
  const filas = CAMPOS
    .filter((c) => datos[c])
    .map((c) => '<tr><td style="padding:4px 12px 4px 0;color:#4b5459">' + c.replace(/_/g, ' ') + '</td><td><b>' +
      escapar(datos[c]) + '</b></td></tr>')
    .join('');
  const html = '<h2 style="color:#0f4c5c">Nuevo encargo ' + numero + '</h2>' +
    '<table>' + filas + '</table>' +
    '<p>' + guardados + ' archivo(s): <a href="' + urlCarpeta + '">abrir carpeta</a> · <a href="' + urlHoja + '">abrir registro</a></p>';
  const opciones = { to: Session.getEffectiveUser().getEmail(), subject: 'Nuevo encargo ' + numero + ' · ' + datos.servicio + ' · ' + datos.nombre, htmlBody: html };
  if (datos.email) opciones.replyTo = datos.email;
  MailApp.sendEmail(opciones);
}

/** Ejecútala una vez desde el editor: da formato a la hoja y pide los permisos. */
function prepararHoja() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  hoja.setName('Encargos');
  hoja.setFrozenRows(1);
  hoja.getRange('1:1').setFontWeight('bold').setBackground('#0f4c5c').setFontColor('#ffffff');
  hoja.getRange('B:B').setNumberFormat('dd/mm/yyyy hh:mm');
  const estados = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Nuevo', 'Revisando', 'Pendiente de pago', 'Pagado', 'En curso', 'Entregado', 'Descartado'], true)
    .build();
  hoja.getRange('C2:C').setDataValidation(estados);
  hoja.autoResizeColumns(1, 20);
  DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId()).getParents().next().getName();
  MailApp.getRemainingDailyQuota();
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Texto seguro para una celda: recorta y evita que se interprete como fórmula. */
function celda(v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date || typeof v === 'number') return v;
  const t = String(v).slice(0, 2000);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function limpiarNombre(t) {
  return String(t).replace(/[\\/:*?"<>|]/g, '-').slice(0, 120);
}

function escapar(t) {
  return String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
}
