import { Zap, Shield, BadgeCheck } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Бързина',
    description: 'Реагираме бързо и достигаме до вас възможно най-скоро, когато имате нужда от помощ.',
  },
  {
    icon: Shield,
    title: 'Коректност',
    description: 'Работим честно и коректно с всеки клиент. Предлагаме ясни условия и професионално обслужване.',
  },
  {
    icon: BadgeCheck,
    title: 'Без скрити такси',
    description: 'Цените ни са прозрачни и предварително уточнени – без неприятни изненади.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Защо да изберете нас</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-white rounded-2xl p-10 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <reason.icon className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">{reason.title}</h3>
              <p className="text-navy-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
