
import React from 'react';
import { SectionHeader } from './SectionHeader';

const tools = [
  "Illustrator",
  "Photoshop",
  "Figma",
  "Canva",
  "Capcut",
  "Html",
  "Css",
  "Javascript"
];

export const Tools: React.FC = () => {
  return (
    <section id="herramientas" className="relative py-12 border-t px-6 border-gray-100 dark:border-[#2e2e2e] transition-colors scroll-mt-20 overflow-hidden dark:bg-[#171717]/10 style={{ backgroundColor: 'hsl(var(--dark-section))' }}">
      <div className="relative z-10">
        <div className="mb-4">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Herramientas" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <div 
                key={tool} 
                className="flex items-center space-x-4 group"
              >
                <div className="w-2 h-2 rounded-full bg-[#f383f7] opacity-60 group-hover:scale-150 transition-transform"></div>
                <span className="text-lg md:text-xl font-light text-gray-700 dark:text-gray-300 transition-colors">
                  {tool}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
