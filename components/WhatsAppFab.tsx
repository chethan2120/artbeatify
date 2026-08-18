import { whatsappUrl } from '@/lib/site';
import WhatsAppIcon from './WhatsAppIcon';

/** Floating WhatsApp button, present on every page. */
export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={whatsappUrl('Hi Manamita! I found your paintings on artbeatify.com.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Manamita on WhatsApp"
    >
      <WhatsAppIcon size={26} />
      <span className="wa-fab-label">Chat on WhatsApp</span>
    </a>
  );
}
