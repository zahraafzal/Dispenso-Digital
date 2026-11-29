import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../config';

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hello Dispenso Digital, I would like to discuss a project.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dispenso Digital on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.65)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
