
import React from 'react';
import { IMAGES } from '../imageConfig';

const Hero: React.FC = () => {
  return (
    <section className="bg-lbe-light py-12 px-4 md:px-12 lg:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="order-2 lg:order-1 space-y-8">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl text-lbe-brown leading-tight">
              La Newsletter <br />
              <span className="italic font-serif text-lbe-gold">de Décembre</span>
            </h2>
            <div className="mt-8">
              <span className="border border-lbe-brown px-4 py-2 text-xs font-bold tracking-widest text-lbe-brown uppercase inline-block">
                L'édito
              </span>
            </div>
          </div>

          <div className="text-gray-600 space-y-6 text-lg font-light leading-relaxed">
            <p>
              Décembre apporte avec lui cette atmosphère unique que l'on aime tant, faite de lumière, de retrouvailles et de <strong className="text-lbe-brown font-semibold">plaisirs gourmands</strong> qui peuvent rester équilibrés.
            </p>
            <p>
              Nos trois bûches Noisette Chocolatée, Coco Exotique et Mandarine Épicée, disponibles en format individuel, 5 personnes et 10 personnes, ouvrent cette édition placée sous le signe d'un <strong className="text-lbe-brown font-semibold">Noël plus doux et plus conscient.</strong>
            </p>
            <p>
              Vous découvrirez aussi un échange inspirant avec Boubacar dans notre podcast, ainsi que des pistes simples pour traverser les fêtes avec légèreté.
            </p>
            <p className="italic text-lbe-gold font-serif text-xl">
              Une invitation à profiter de cette période lumineuse avec plaisir, curiosité et sérénité.
            </p>
          </div>

          <div className="pt-4">
            <button className="bg-lbe-accent text-white px-8 py-4 text-xs font-bold tracking-widest uppercase hover:bg-lbe-brown transition-colors shadow-sm">
              Découvrir la collection
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="order-1 lg:order-2 relative h-[500px] lg:h-[700px] w-full">
          <img 
            src={IMAGES.HERO.MAIN} 
            alt="Bûches de Noël avec bokeh" 
            className="w-full h-full object-cover shadow-xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
