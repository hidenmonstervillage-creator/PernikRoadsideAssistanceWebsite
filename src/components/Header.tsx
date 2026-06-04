import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-orange-500 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
          <Phone className="w-4 h-4" />
          <a href="tel:0888138498" className="font-semibold text-sm md:text-base hover:underline">
            Телефон: 088 813 8498
          </a>
        </div>
      </div>
      <nav className="bg-navy-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img
              src="/0-02-05-96aa433bc70558e12d6f4478b8b26dfabe6f6406a5ecae52fe81fc8f99212569_a232c81e06ff4255.jpg"
              alt="ТеаХелп лого"
              className="h-14 w-14 rounded-full object-cover"
            />
          </a>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-navy-800 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li><a href="#services" className="hover:text-orange-500 transition-colors">Услуги</a></li>
            <li><a href="#why-us" className="hover:text-orange-500 transition-colors">Защо нас</a></li>
            <li><a href="#gallery" className="hover:text-orange-500 transition-colors">Галерия</a></li>
            <li><a href="#faq" className="hover:text-orange-500 transition-colors">Въпроси</a></li>
            <li>
              <a
                href="tel:0888138498"
                className="bg-orange-500 hover:bg-orange-600 px-5 py-2.5 rounded-full font-semibold transition-colors"
              >
                Обади се
              </a>
            </li>
          </ul>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-navy-800 border-t border-navy-700 px-4 py-4">
            <ul className="flex flex-col gap-4 text-sm font-medium">
              <li><a href="#services" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-orange-500 transition-colors">Услуги</a></li>
              <li><a href="#why-us" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-orange-500 transition-colors">Защо нас</a></li>
              <li><a href="#gallery" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-orange-500 transition-colors">Галерия</a></li>
              <li><a href="#faq" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-orange-500 transition-colors">Въпроси</a></li>
              <li>
                <a
                  href="tel:0888138498"
                  className="block text-center bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-full font-semibold transition-colors"
                >
                  Обади се сега
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
