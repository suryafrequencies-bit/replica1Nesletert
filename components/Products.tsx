
import React from 'react';
import SectionHeading from './SectionHeading';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { IMAGES } from '../imageConfig';

const products: Product[] = [
  {
    id: 1,
    title: "LA NOISETTE CHOCOLATÉE",
    description: "Une alliance généreuse de noisette et de chocolat, entre croustillant, biscuit moelleux et mousse légère.",
    image: IMAGES.PRODUCTS.NOISETTE
  },
  {
    id: 2,
    title: "LA COCO EXOTIQUE",
    description: "Une bûche lumineuse, portée par la douceur de la noix de coco et la fraîcheur d'un cœur mangue fruits de la passion.",
    image: IMAGES.PRODUCTS.COCO
  },
  {
    id: 3,
    title: "LA MANDARINE ÉPICÉE",
    description: "Une interprétation chaleureuse de Noël, où les épices rencontrent la clémentine de Corse et la vanille.",
    image: IMAGES.PRODUCTS.MANDARINE
  }
];

const Products: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          subtitle="Gourmandise Consciente" 
          title="LES PRODUITS À LA UNE" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="overflow-hidden aspect-square mb-6">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-xl font-serif font-bold text-lbe-brown mb-4 uppercase tracking-wide">
                {product.title}
              </h3>
              <p className="text-gray-500 font-light leading-relaxed mb-6 text-sm">
                {product.description}
              </p>
              <a href="#" className="inline-flex items-center text-xs font-bold tracking-widest text-lbe-brown uppercase group-hover:text-lbe-accent transition-colors">
                En savoir plus <ArrowRight size={14} className="ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
