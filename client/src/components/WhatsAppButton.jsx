import { FaWhatsapp } from 'react-icons/fa';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './WhatsAppButton.css';

export default function WhatsAppButton({ message }) {
  const { whatsapp } = useConfig();
  const defaultMsg = 'Hello! I would like to enquire about your carpentry services.';
  const href = whatsappLink(whatsapp, message || defaultMsg);

  return (
    <a
      href={href}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
