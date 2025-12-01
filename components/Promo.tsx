
import React from 'react';
import { Copy } from 'lucide-react';
import { IMAGES } from '../imageConfig';

const Promo: React.FC = () => {
  return (
    <section className="bg-lbe-light py-12 px-4 pb-24">
      <div className="max-w-5xl mx-auto bg-white p-6 md:p-0 shadow-lg relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          
          {/* Left Text */}
          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16">
            <span className="bg-gray-100 px-3 py-1 text-xs font-bold tracking-widest text-gray-500 uppercase inline-block mb-6">
              Bon Plan
            </span>
            <h3 className="text-4xl font-serif text-lbe-brown mb-2">
              -10% sur les Brownies
            </h3>
            <p className="text-3xl font-serif italic text-lbe-accent mb-6">
              sur la boutique en ligne
            </p>
            <p className="text-gray-500 font-light text-sm mb-8 leading-relaxed">
              Jusqu'au 15 avril, bénéficiez de 10% de remise sur nos délicieux brownies achetés en boutique en mentionnant le code NEWSLETTER.
            </p>
            <button className="bg-lbe-accent text-white px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-lbe-brown transition-colors flex items-center gap-3">
              Utiliser le code <Copy size={16} />
            </button>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 h-[300px] md:h-[500px]">
            <img 
              src={IMAGES.PROMO.BROWNIES} 
              alt="Concert crowd with lights" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
        {/* Decorative border outline effect */}
        <div className="absolute top-4 left-4 right-4 bottom-4 border border-gray-100 pointer-events-none hidden md:block"></div>
      </div>
    </section>
  );
};

export default Promo;
