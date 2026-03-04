import { Phone } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511999999999" // Substituir pelo número real
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-alien-green text-black p-4 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:scale-110 hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] transition-all duration-300 group animate-bounce"
      aria-label="Falar no WhatsApp"
    >
      <Phone className="w-8 h-8 group-hover:rotate-12 transition-transform" />
    </a>
  );
}