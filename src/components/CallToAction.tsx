import { Phone, HeartHandshake, Zap, Clock, BadgeCheck } from 'lucide-react';

const features = [
  { icon: HeartHandshake, text: 'КОРЕКТНО ОБСЛУЖВАНЕ' },
  { icon: Zap, text: 'СКОРОСТНО ОТЗОВАВАНЕ' },
  { icon: Clock, text: 'РАЗПОЛОЖЕНИЕ 24/7' },
  { icon: BadgeCheck, text: 'БЕЗ СКРИТИ ТАКСИ' },
];

export default function CallToAction() {
  return (
    <section className="py-20 md:py-28 bg-navy-900 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Обадете се сега</h2>
        <p className="text-navy-300 text-lg mb-10">
          Ще ви помогнем тогава, когато имате най-голяма нужда
        </p>
        <a
          href="tel:0888138498"
          className="inline-flex items-center gap-4 bg-orange-500 hover:bg-orange-600 text-white text-2xl md:text-3xl font-bold px-10 py-6 rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105 mb-12"
        >
          <Phone className="w-8 h-8" />
          088 813 8498
        </a>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.text} className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-orange-400" />
              </div>
              <p className="text-sm font-semibold text-navy-200">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
