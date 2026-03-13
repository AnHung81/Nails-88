import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={16}
        className={star <= rating ? 'text-primary fill-primary' : 'text-gray-300 fill-gray-300'}
      />
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section id="arvostelut" className="py-24 bg-light relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider text-sm uppercase">Asiakkaamme kertovat</span>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mt-3 mb-4">Arvostelut</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-gray-600 max-w-xl mx-auto">
            Yli 200 tyytyväistä asiakasta Leppävaarassa. Lue mitä he sanovat kokemuksistaan.
          </p>
        </div>

        {/* Desktop grid — show 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-sm border border-rose-50 flex flex-col gap-4 hover:shadow-md hover:border-primary/20 transition-all duration-300">
              <Quote size={32} className="text-primary/30" />
              <p className="text-gray-700 leading-relaxed flex-grow italic">"{t.text}"</p>
              <div>
                <StarRating rating={t.rating} />
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-dark">{t.name}</p>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{t.service}</span>
                  </div>
                  {t.date && <p className="text-xs text-gray-400">{t.date}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-rose-50 flex flex-col gap-4 min-h-[260px]">
            <Quote size={32} className="text-primary/30" />
            <p className="text-gray-700 leading-relaxed flex-grow italic">"{TESTIMONIALS[activeIndex].text}"</p>
            <div>
              <StarRating rating={TESTIMONIALS[activeIndex].rating} />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-dark">{TESTIMONIALS[activeIndex].name}</p>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{TESTIMONIALS[activeIndex].service}</span>
                </div>
                {TESTIMONIALS[activeIndex].date && <p className="text-xs text-gray-400">{TESTIMONIALS[activeIndex].date}</p>}
              </div>
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-primary w-6' : 'bg-gray-300'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Extra 2 cards visible on xl screens */}
        <div className="hidden xl:grid grid-cols-2 gap-8 mt-8">
          {TESTIMONIALS.slice(3).map((t, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-sm border border-rose-50 flex flex-col gap-4 hover:shadow-md hover:border-primary/20 transition-all duration-300">
              <Quote size={32} className="text-primary/30" />
              <p className="text-gray-700 leading-relaxed flex-grow italic">"{t.text}"</p>
              <div>
                <StarRating rating={t.rating} />
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-dark">{t.name}</p>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{t.service}</span>
                  </div>
                  {t.date && <p className="text-xs text-gray-400">{t.date}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => <Star key={s} size={18} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="font-bold text-dark text-lg">5.0</span>
            <span className="text-gray-500 text-sm">Google-arvostelut</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
