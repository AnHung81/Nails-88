import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

const COOKIE_KEY = 'nails88_cookie_consent';

const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      // Small delay so it doesn't flash immediately on load
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, 'all');
    setVisible(false);
  };

  const essential = () => {
    localStorage.setItem(COOKIE_KEY, 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6 animate-slide-up">
      <div className="max-w-4xl mx-auto bg-dark text-white rounded-2xl shadow-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        
        {/* Icon */}
        <div className="flex-shrink-0 w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
          <Cookie size={22} className="text-primary" />
        </div>

        {/* Text */}
        <div className="flex-grow">
          <p className="font-bold text-sm mb-1">Käytämme evästeitä</p>
          <p className="text-gray-400 text-xs leading-relaxed">
            Käytämme evästeitä parantaaksemme käyttäjäkokemusta ja analysoidaksemme sivuston liikennettä.
            Voit hyväksyä kaikki evästeet tai valita vain välttämättömät.{' '}
            <a href="#" className="text-primary underline hover:text-white transition-colors">Lue tietosuojaseloste</a>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0 w-full sm:w-auto">
          <button
            onClick={essential}
            className="px-4 py-2 text-xs font-bold border border-gray-600 rounded-lg hover:border-gray-400 text-gray-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Vain välttämättömät
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-xs font-bold bg-primary hover:bg-white hover:text-primary text-white rounded-lg transition-colors whitespace-nowrap"
          >
            Hyväksy kaikki
          </button>
        </div>

        {/* Close */}
        <button
          onClick={essential}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          aria-label="Sulje"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
