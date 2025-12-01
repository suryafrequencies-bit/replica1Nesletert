import React from 'react';
import { Star } from 'lucide-react';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  dark?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ subtitle, title, dark = false }) => {
  return (
    <div className="text-center mb-16 space-y-4">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${dark ? 'bg-lbe-accent' : 'bg-lbe-accent'} text-white mx-auto mb-4`}>
        <Star size={20} fill="white" />
      </div>
      <h4 className={`text-xs font-bold tracking-[0.2em] uppercase ${dark ? 'text-lbe-gold' : 'text-lbe-accent'}`}>
        {subtitle}
      </h4>
      <h2 className={`text-4xl md:text-5xl font-serif ${dark ? 'text-white' : 'text-lbe-brown'}`}>
        {title}
      </h2>
      {!dark && <div className="w-16 h-px bg-lbe-accent mx-auto mt-6"></div>}
    </div>
  );
};

export default SectionHeading;