import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-lbe-dark text-lbe-light py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Left: Brand & Mission */}
        <div className="max-w-md space-y-8">
          <h2 className="text-2xl tracking-widest font-serif text-white uppercase">
            LES BELLES ENVIES
          </h2>
          <p className="text-gray-400 font-light leading-relaxed text-sm">
            Oubliez le sucre, pas vos envies. La haute pâtisserie accessible à tous, sans compromis sur le goût ni sur la santé.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Right: Locations */}
        <div className="flex flex-col items-start md:items-end space-y-8 text-right md:text-right w-full md:w-auto">
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4 border-b border-gray-700 pb-2 inline-block">
              Nos Boutiques
            </h4>
            
            <div className="mb-6">
              <p className="text-lg text-white font-sans font-medium">Paris 17ème</p>
              <p className="text-gray-400 text-sm font-light font-sans">17 Rue Poncelet</p>
              <p className="text-gray-400 text-sm font-light font-sans">01 46 22 71 19</p>
            </div>

            <div>
              <p className="text-lg text-white font-sans font-medium">Paris 5ème</p>
              <p className="text-gray-400 text-sm font-light font-sans">3 Rue Monge</p>
              <p className="text-gray-400 text-sm font-light font-sans">01 42 38 01 41</p>
            </div>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center md:text-left">
        <p className="text-gray-600 text-xs">© 2024 LES BELLES ENVIES. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;