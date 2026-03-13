import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const BookingCTA: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
      setVisible(scrolled);
      setAtBottom(nearBottom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible || atBottom) return null;

  return (
    <a
      href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
      className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-dark text-white rounded-full shadow-2xl shadow-primary/40 flex items-center gap-3 px-6 py-4 font-bold transition-all duration-300 hover:scale-105 active:scale-95 group"
      aria-label="Varaa aika soittamalla"
    >
      <div className="relative">
        <Phone size={20} />
        {/* Pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-white/30 animate-ping group-hover:animate-none" />
      </div>
      <span className="hidden sm:inline text-sm">Varaa Aika</span>
    </a>
  );
};

export default BookingCTA;
