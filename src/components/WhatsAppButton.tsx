'use client';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/77001234567'; // TODO: замени на реальный номер Акерке

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </a>
  );
}
