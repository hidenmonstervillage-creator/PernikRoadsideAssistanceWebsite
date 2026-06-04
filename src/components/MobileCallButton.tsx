import { Phone } from 'lucide-react';

export default function MobileCallButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <a
        href="tel:1111222333"
        className="relative flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full shadow-xl shadow-orange-500/40"
        aria-label="Обади се"
      >
        <span className="absolute inset-0 rounded-full bg-orange-500 animate-pulse-ring" />
        <Phone className="w-7 h-7 text-white relative z-10" />
      </a>
    </div>
  );
}
