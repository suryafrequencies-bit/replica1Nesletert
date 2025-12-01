import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center w-full">
        <div className="flex flex-col mb-6 md:mb-0">
          <h1 className="text-4xl md:text-5xl tracking-widest font-serif text-lbe-brown font-bold text-center md:text-left">
            LES BELLES ENVIES
          </h1>
          <span className="text-lbe-gold italic text-lg font-serif mt-1 text-center md:text-left">
            La Newsletter
          </span>
        </div>
        
        <nav>
          <ul className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-bold tracking-widest text-lbe-brown uppercase">
            <li><a href="#" className="hover:text-lbe-gold transition-colors">Pâtisseries</a></li>
            <li><a href="#" className="hover:text-lbe-gold transition-colors">Chocolats</a></li>
            <li><a href="#" className="hover:text-lbe-gold transition-colors">Notre Histoire</a></li>
            <li><a href="#" className="hover:text-lbe-gold transition-colors">Blog</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;