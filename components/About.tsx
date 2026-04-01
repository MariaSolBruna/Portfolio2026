
import React from 'react';
import { SectionHeader } from './SectionHeader';

const LocationIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);

/**
 * Para subir tu foto:
 * 1. Ve a la carpeta 'images' en la raíz de tu proyecto.
 * 2. Guarda tu foto como 'perfil.png' (preferentemente sin fondo).
 */
const getProfileImage = () => {
  try {
    return new URL('../images/perfil.png', import.meta.url).href;
  } catch (e) {
    return "";
  }
};

export const About: React.FC = () => {
  const profileImage = getProfileImage();

  return (
    <section id="sobre-mi" className="relative py-14 border-t px-6 border-gray-100 dark:border-gray-900 transition-colors scroll-mt-20 overflow-hidden  bg-white dark:bg-[#171717]/40">
      <div className="relative z-10">
        <SectionHeader title="Sobre mí" />
        
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative flex justify-center pt-4">
            {/* Contenedor violeta */}
            <div className="w-52 h-72 md:w-72 md:h-96 bg-[#f2b0f5] rounded-[3.5rem] relative shadow-lg overflow-hidden flex items-end justify-center">
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Maria Sol Bruna"
                  className="w-full h-full object-contain object-bottom transition-transform duration-500 translate-y-16 scale-110 hover:scale-115 z-10"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white/50 text-xs font-bold uppercase tracking-widest text-center px-4">
                  Coloca perfil.png en la carpeta images
                </div>
              )}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
            </div>
          </div>
          
          <div className="flex flex-col justify-center space-y-6 text-base text-gray-600 dark:text-gray-400 font-light leading-relaxed transition-colors max-w-lg mx-auto md:mx-0">
            <p className="text-gray-900 dark:text-white font-medium text-2xl">
              Diseño Gráfico - UX UI
            </p>
            <p>
              Soy una diseñadora enfocada en crear soluciones visuales claras, funcionales y con identidad. Me interesa comprender cada proyecto en profundidad para aportar no solo desde el diseño, sino también desde la estrategia y la comunicación.
            </p>
            <p>
              Soy responsable, creativa y autodidacta. Valoro el trabajo en equipo y la colaboración como parte fundamental de cada proyecto.
            </p>
            
            <div className="flex items-center space-x-2 pt-4 group">
              <LocationIcon className="w-5 h-5 text-[#f383f7] transition-all" />
              <span className="text-base font-medium text-gray-500 dark:text-gray-400 tracking-wide uppercase">
                Buenos Aires, Argentina
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};