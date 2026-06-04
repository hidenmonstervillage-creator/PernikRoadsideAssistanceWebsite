import { Fuel, Battery, Truck, Circle, AlertTriangle, Container } from 'lucide-react';

const services = [
  {
    icon: Fuel,
    title: 'Доставка на гориво',
    description: 'Бързо доставяме гориво до вашето местоположение, когато останете без бензин или дизел.',
  },
  {
    icon: Battery,
    title: 'Подаване на ток и стартиране на автомобил',
    description: 'Помагаме при изтощен акумулатор и стартираме автомобила ви на място.',
  },
  {
    icon: Truck,
    title: 'Аварийно теглене и изтегляне',
    description: 'Безопасно изтегляне на автомобили от труднодостъпни места.',
  },
  {
    icon: Circle,
    title: 'Смяна на спукана гума',
    description: 'Смяна на гума на място без излишно чакане.',
  },
  {
    icon: AlertTriangle,
    title: 'Помощ при закъсване или авария',
    description: 'Бърза реакция при всякакви проблеми на пътя.',
  },
  {
    icon: Container,
    title: 'Теглене на тежкотоварни автомобили',
    description: 'Професионално теглене и транспорт на тежкотоварни превозни средства.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Нашите услуги</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-3">{service.title}</h3>
              <p className="text-navy-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
