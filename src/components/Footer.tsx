import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Пътна Помощ <span className="text-orange-500">Перник</span>
            </h3>
            <p className="text-navy-300 leading-relaxed">
              Професионална пътна помощ и теглене на автомобили в Перник и региона. Разчитайте на нас 24/7.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Контакти</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <a href="tel:0888138498" className="text-navy-200 hover:text-orange-500 transition-colors">
                  Телефон: 088 813 8498
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <a href="mailto:info@putnapomoshtpernik.bg" className="text-navy-200 hover:text-orange-500 transition-colors">
                  info@putnapomoshtpernik.bg
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-navy-200">Перник, България</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Работно време</h4>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-500 shrink-0" />
              <span className="text-navy-200">Денонощни услуги 24/7</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-800 py-6 text-center">
        <p className="text-navy-400 text-sm">
          Made by{' '}
          <a
            href="https://autoclick.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:text-orange-400 transition-colors"
          >
            autoclick.pro
          </a>
        </p>
      </div>
    </footer>
  );
}
