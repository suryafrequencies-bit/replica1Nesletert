
import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';
import { IMAGES } from '../imageConfig';

const posts: BlogPost[] = [
  {
    id: 1,
    category: "Histoire",
    title: "3 Choses à savoir sur la bûche",
    excerpt: "La bûche occupe une place unique dans l'imaginaire des fêtes, à la fois symbole de tradition et terrain de jeu pour les pâtissiers.",
    image: IMAGES.BLOG.HISTOIRE
  },
  {
    id: 2,
    category: "Santé",
    title: "Fatigue des fêtes : et si c'était le sucre ?",
    excerpt: "On imagine volontiers les fêtes comme une période lumineuse. Pourtant, beaucoup ressentent une fatigue diffuse, parfois dès le...",
    image: IMAGES.BLOG.SANTE
  },
  {
    id: 3,
    category: "Conseils",
    title: "Comment réduire le sucre sans frustration ?",
    excerpt: "Retrouver de la légèreté dans son alimentation passe souvent par de petits ajustements bien choisis. Avec son regard pragmatique.",
    image: IMAGES.BLOG.CONSEILS
  }
];

const Blog: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-lbe-accent text-white mx-auto mb-4">
            <BookOpen size={20} />
          </div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-lbe-accent mb-2">
            L'actualité gourmande
          </h4>
          <h2 className="text-5xl font-serif text-lbe-brown">
            MAGAZINE
          </h2>
          <div className="w-12 h-px bg-lbe-accent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="group">
              <div className="overflow-hidden mb-6 relative">
                 <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 border-[8px] border-white/20 pointer-events-none"></div>
              </div>
              <div className="pr-4">
                <span className="text-xs font-bold tracking-widest text-lbe-accent uppercase mb-2 block">
                  {post.category}
                </span>
                <h3 className="text-2xl font-serif font-bold text-lbe-brown mb-4 leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-500 font-light text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <a href="#" className="inline-flex items-center text-xs font-bold tracking-widest text-lbe-brown uppercase group-hover:text-lbe-accent transition-colors">
                  Lire l'article <ArrowRight size={14} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
