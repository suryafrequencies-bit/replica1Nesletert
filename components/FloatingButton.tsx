import React from 'react';
import { ChefHat } from 'lucide-react';

const FloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button className="bg-[#30211d] text-white px-5 py-3 rounded-full shadow-2xl hover:bg-lbe-accent transition-all duration-300 flex items-center gap-3 group border border-white/10">
        <ChefHat size={20} className="group-hover:rotate-12 transition-transform" />
        <span className="font-serif font-bold text-sm tracking-wide">L'Assistant Pâtissier</span>
      </button>
    </div>
  );
};

export default FloatingButton;