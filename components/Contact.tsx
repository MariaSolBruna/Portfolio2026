
import React from 'react';
import { SectionHeader } from './SectionHeader';

export const Contact: React.FC = () => {
  return (
    <section id="contacto" className="relative py-12 border-t px-6 border-gray-100 dark:border-gray-900 transition-colors scroll-mt-20 overflow-hidden">
      <div className="relative z-10">
        <SectionHeader title="Contacto" />

        <div className="max-w-6xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="w-full max-w-2xl">
            <h3 className="text-3xl md:text-4xl lg:text-4xl font-semibold text-gray-900 dark:text-white mb-6 transition-colors leading-tight">
              ¿Hablamos de tu próximo proyecto?
            </h3>
            <p className="text-xl md:text-2xl font-light text-gray-500 dark:text-gray-400 leading-relaxed">
              Me motiva colaborar en propuestas creativas y nuevos desafíos.
            </p>
          </div>
          
          <div className="flex flex-col space-y-4 md:text-right flex-shrink-0">
            <a 
              href="mailto:solbruna5@gmail.com" 
              className="text-sm font-bold text-gray-900 dark:text-gray-100 hover:text-[#f383f7] transition-all tracking-widest"
            >
              GMAIL
            </a>
            <a 
              href="https://linkedin.com/in/maria-sol-bruna" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm font-bold text-gray-900 dark:text-gray-100 hover:text-[#f383f7] transition-all tracking-widest"
            >
              LINKEDIN
            </a>
            <a 
              href="/CVGraphicUXUI_MariaSolBruna.pdf" 
              download
              className="text-sm font-bold text-[#f383f7] hover:opacity-70 transition-all tracking-widest border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 dark:border-gray-900"
            >
              DESCARGAR CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
