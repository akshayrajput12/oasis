
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/80 backdrop-blur-xl rounded-full px-8 py-4 shadow-lg border border-petal/30 pointer-events-auto">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="size-6 bg-earth-green rounded-full transition-transform group-hover:scale-125"></div>
          <span className="font-display font-bold text-xl tracking-tight text-earth-green">Gravita Oasis</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href}
              href={item.href} 
              className="text-sm font-semibold text-earth-green/80 hover:text-clay transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button className="px-6 py-2.5 rounded-full bg-earth-green text-cream text-sm font-bold hover:bg-clay hover:scale-105 transition-all shadow-md active:scale-95">
          Get Audit Ready
        </button>
      </div>
    </nav>
  );
};

export default Header;
