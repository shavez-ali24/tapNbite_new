import { contact } from '../data/contact.js';
import { WhatsApp } from './icons.jsx';

export default function DemoLink() {
  return (
    <a
      data-demo
      className="choice inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-center font-display text-base font-semibold text-white shadow-md hover:bg-emerald-900 focus-visible:outline-offset-4"
      href={
        contact.whatsapp +
        '?text=' +
        encodeURIComponent('Hi Tap N Bite, I would like a restaurant demo. What times are available?')
      }
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsApp className="h-5 w-5 shrink-0" /> Request a demo on WhatsApp
    </a>
  );
}
