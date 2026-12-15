import { contact } from '../data/contact.js';
import { WhatsApp } from './icons.jsx';

export default function WhatsAppButton() {
  return (
    <a
      href={
        contact.whatsapp +
        '?text=Hi%20Tap%20N%20Bite%2C%20I%27d%20like%20to%20know%20more%20about%20your%20QR%20ordering%20system.'
      }
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-pulse-ring" />
      <WhatsApp className="relative h-7 w-7" />
    </a>
  );
}
