
import React from 'react';
import { SectionHeader } from './SectionHeader';

interface ExperienceItem {
  title: string;
  location?: string;
  description: string[];
  date: string;
}

const experiences: ExperienceItem[] = [
   {
    title: "Diseñadora UX/UI",
    location: "Proyecto colaborativo “App mobile - Banco Saint Patrick”",
    date: "2026 - Actualidad",
    description: [
      "Organización inicial del proyecto y alineación de objetivos junto al equipo.",
      "Análisis competitivo (benchmark) para identificar oportunidades de mejora en la experiencia de usuario.",
      "Desarrollo de proto-personas, user journey maps y wireframes.",
      "Definición de lineamientos visuales y componentes UI para asegurar consistencia en la interfaz."
    ]
  },
  {
    title: "Diseñadora de Contenido Visual para Redes Sociales",
    location: "Fundación Argentina Libre de Corrupción",
    date: "2025 - Actualidad",
    description: [
      "Rediseño de identidad visual.",
      "Diseño de piezas gráficas para Instagram y LinkedIn.",
      "Desarrollo de la web institucional mediante mockup en Figma + vibe coding.",
      "Trabajo en conjunto con el equipo de Comunicación."
    ]
  },
  {
    title: "Diseñadora UI - Gráfica",
    location: "Proyecto colaborativo “Scaly”",
    date: "02/2026 - 03/2026",
    description: [
      "Diseño de identidad visual y componentes reutilizables.",
      "Desarrollo de UI Kit en Figma para asegurar consistencia visual.",
      "Definición de un sistema visual claro y consistente para mejorar la experiencia del usuario."
    ]
  },
  {
    title: "Diseñadora Gráfica",
    location: "Grafistore",
    date: "2024 - 2025",
    description: [
      "Diseño de piezas gráficas digitales e impresas.",
      "Manejo de software de diseño.",
      "Colaboración con el equipo de trabajo para asegurar tiempos y entregas.",
      "Tareas de pre y post impresión."
    ]
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experiencia" className="relative py-16 px-6 border-t border-gray-100 dark:border-gray-900 transition-colors scroll-mt-20 overflow-hidden bg-white dark:bg-[#171717]/40">
      <div className="relative z-10">
        <SectionHeader title="Experiencia laboral" />

        <div className="max-w-4xl mx-auto px-6">
          <div className="relative border-l-2 border-gray-900 dark:border-gray-100 ml-4 md:ml-0">
            {experiences.map((exp, index) => (
              <div key={index} className="group mb-2 last:mb-0 relative pl-8 md:pl-12">
                {/* Punto en la línea de tiempo que reacciona al hover del grupo */}
                <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-[#f383f7] border-4 border-[#fcfcfc] dark:border-[#0a0a0a] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_rgba(243,131,247,0.5)] z-20"></div>
                
                {/* Contenedor con efecto de iluminación al pasar el mouse */}
                <div className="relative p-4 md:p-6 rounded-[2rem] transition-all duration-500 hover:bg-white dark:hover:bg-white/[0.03] hover:shadow-xl hover:shadow-black/[0.02] dark:hover:shadow-none border border-transparent hover:border-gray-50 dark:hover:border-white/5">
                  <div className="flex flex-col space-y-2">
                    <span className="text-sm font-bold text-[#f383f7] uppercase tracking-widest">
                      {exp.date}
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white transition-colors">
                      {exp.title}
                    </h3>
                    {exp.location && (
                      <p className="text-lg font-medium text-gray-500 dark:text-gray-400 italic">
                        {exp.location}
                      </p>
                    )}
                    <ul className="mt-4 space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-600 dark:text-gray-400 font-light leading-relaxed flex items-start">
                          {/* <span className="mr-2 mt-2 w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-[#262626] flex-shrink-0"></span> */}
                         <span className="mr-2 mt-2 w-1.5 h-1.5 rounded-full bg-[#f383f7]/70 group-hover:bg-[#f383f7] transition-colors flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
