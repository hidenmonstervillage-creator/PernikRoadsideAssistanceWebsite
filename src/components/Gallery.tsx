import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const images = [
  {
    url: '/viber_image_2026-05-30_14-27-56-304.jpg',
    alt: 'Пътна помощ - теглене на автомобил',
  },
  {
    url: '/viber_image_2026-05-30_14-27-54-039.jpg',
    alt: 'Теглене на повреден автомобил',
  },
  {
    url: '/viber_image_2026-05-30_14-17-21-713.jpg',
    alt: 'Пътна помощ при авария',
  },
  {
    url: '/viber_image_2026-05-30_14-17-20-533.jpg',
    alt: 'Ремонт на автомобил на пътя',
  },
  {
    url: '/viber_image_2026-05-30_14-17-17-255.jpg',
    alt: 'Професионална пътна помощ',
  },
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Галерия</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-xl aspect-[16/9]">
            <img
              src={images[current].url}
              alt={images[current].alt}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-orange-500 hover:text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
            aria-label="Предишна снимка"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-orange-500 hover:text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
            aria-label="Следваща снимка"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex justify-center gap-2 mt-6">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === current ? 'bg-orange-500 scale-125' : 'bg-navy-200 hover:bg-navy-400'
                }`}
                aria-label={`Снимка ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
