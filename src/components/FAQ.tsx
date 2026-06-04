import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Колко бързо можете да пристигнете?',
    answer: 'Средното ни време за реакция е 20-30 минути в рамките на Перник и околностите. В зависимост от трафика и местоположението, може да пристигнем и по-бързо.',
  },
  {
    question: 'Работите ли денонощно?',
    answer: 'Да, предлагаме денонощни услуги 24 часа в денонощието, 7 дни в седмицата, включително празнични дни.',
  },
  {
    question: 'Какви видове автомобили обслужвате?',
    answer: 'Обслужваме всички видове превозни средства – леки автомобили, бусове, джипове, мотоциклети и тежкотоварни автомобили.',
  },
  {
    question: 'Има ли допълнителни такси през нощта?',
    answer: 'Нашите цени са прозрачни и се уточняват предварително по телефона. Няма скрити такси или неочаквани допълнителни разходи.',
  },
  {
    question: 'Как мога да заплатя за услугата?',
    answer: 'Приемаме плащане в брой и по банков път. Цената се уточнява предварително при обаждането.',
  },
  {
    question: 'Предлагате ли услуги извън Перник?',
    answer: 'Основно обслужваме район Перник, но при необходимост можем да организираме транспорт и до по-далечни дестинации. Свържете се с нас за повече информация.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Често задавани въпроси</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-navy-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-orange-500 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-5">
                  <p className="text-navy-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
