// Hueco visible para un dato que falta confirmar. Buscar "PENDIENTE" para revisarlos todos.
export default function Pendiente({ children, bloque = false }) {
  const Tag = bloque ? 'div' : 'mark';
  return <Tag className={`pendiente ${bloque ? 'pendiente--bloque' : ''}`}>[PENDIENTE: {children}]</Tag>;
}
