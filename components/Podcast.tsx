
import React from 'react';
import { Mic, Play } from 'lucide-react';
import { IMAGES } from '../imageConfig';

const Podcast: React.FC = () => {
  return (
    <section className="bg-lbe-light py-20 px-4">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-lbe-accent text-white mx-auto mb-6 absolute -top-8 left-1/2 transform -translate-x-1/2">
            <Mic size={24} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-lbe-brown uppercase tracking-widest pt-12">
            Les Belles Rencontres
          </h2>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-lbe-gold mt-4">
            Un podcast produit par Les Belles Envies
          </p>
        </div>

        <div className="bg-white shadow-xl flex flex-col md:flex-row overflow-hidden max-w-5xl mx-auto">
          {/* Image */}
          <div className="w-full md:w-1/2 h-[400px] md:h-auto">
            <img 
              src={IMAGES.PODCAST.EPISODE} 
              alt="Bébé et parent" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
              Épisode du mois
            </span>
            <h3 className="text-3xl md:text-4xl font-serif text-lbe-brown mb-6">
              Boubacar : <br />
              <span className="italic text-lbe-gold">Transformer sa vie en réduisant le sucre</span>
            </h3>
            
            <div className="pl-4 border-l-2 border-lbe-accent mb-8">
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Créateur du compte @lebigproject, Boubacar partage son parcours inspirant : une perte de 30 kilos et une transformation profonde de son rapport à l'alimentation.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Il milite pour une approche flexible et positive du "manger mieux", loin des interdits. Une discussion passionnante sur le collectif Sugar Free et la gourmandise consciente.
              </p>
            </div>

            <div>
              <button className="bg-lbe-dark text-white px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-lbe-accent transition-colors flex items-center gap-2">
                <Play size={12} fill="white" /> Écouter l'épisode
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Podcast;
