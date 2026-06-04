import { PhoneCall } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/viber_изображение_2026-06-04_13-38-29-825.jpg)',
        }}
      />
      <div className="absolute inset-0 bg-navy-900/75" />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 tracking-tight animate-fade-in-up">
          ПЪТНА ПОМОЩ ПЕРНИК
        </h1>
        <p className="text-3xl md:text-4xl text-white font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          ТеаХелп 24/7
        </p>
        <p className="text-xl md:text-2xl text-orange-400 font-bold mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          НАЛИЧНА 24/7
        </p>
        <a
          href="tel:0888138498"
          className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white text-lg md:text-xl font-bold px-8 py-4 rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          <PhoneCall className="w-6 h-6" />
          ПОТЪРСЕТЕ НИ СЕГА
        </a>
      </div>
    </section>
  );
}
