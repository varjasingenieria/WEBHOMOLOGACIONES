import { siWhatsapp } from 'simple-icons';

// Logo oficial de WhatsApp (simple-icons). Hereda el color del texto.
export default function IconoWhatsApp({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}
