import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { object } from 'framer-motion/client';

const getImagePath = (subfolder: string, fileName: string) => {
  try {
    return new URL(`../images/newImages/${fileName}`, import.meta.url).href;
  } catch (e) {
    console.error("No se pudo resolver la ruta de la imagen:", fileName);
    return "";
  }
};

const projects = [
  {
    id: 1,
    number: "PROYECTO ACADÉMICO",
    title: "Fruity Taste",
    problem: "Fruity Taste es una marca conceptual de helados sin azúcar elaborados con ingredientes naturales. El proyecto de branding se enfocó en transmitir frescura, naturalidad y una estética amigable a través de una identidad visual simple y colorida.",
    objective: "Se desarrolló el logotipo, un sistema gráfico inspirado en las formas orgánicas de la fruta y propuestas de packaging para distintos sabores, utilizando paletas cromáticas diferenciadas que permiten identificar cada variedad del producto.",
    user: "Illustrator, Photoshop, y generación de imágenes con IA.",
    image: getImagePath("Fruity", "FruityMockup2.png"),
    imageAlt: "Fruity Taste",
  },
  {
    id: 2,
    number: "Rediseño de Identidad Visual",
    title: "Fundación ALC",
    problem: "Mi rol actual dentro de la fundación incluye el diseño de piezas gráficas para redes sociales, adaptando el contenido visual a la identidad institucional y colaborando con el equipo de Comunicación para mantener una línea estética clara y coherente.",
    objective: "El desarrollo de la nueva identidad visual incluyó la creación de un logotipo moderno y versátil que refleja la misión de la fundación, el desarrollo de una paleta de colores vibrante y profesional que mejora la presencia en redes sociales, y la definición del estilo gráfico y los lineamientos visuales para asegurar la consistencia en todas las piezas de comunicación.",
    user: "Canva, Illustrator, Photoshop y generación de imágenes con IA.",
    image: getImagePath("ALC", "ALCMockup2.png"),
    imageAlt: "ALC",
    // details: [
    //   "Diseño de isotipo e imagotipo",
    //   "Paleta cromática profesional",
    //   "Tarjetas personales y papelería",
    //   "Material de comunicación corporativa"
    // ]
  },
  {
    id: 3,
    number: "Diseño de Identidad Visual",
    title: "HAMBACH",
    problem: "Logo, paleta de colores e identidad visual para un taller mecánico especializado en Mercedes-Benz y Smart, reflejando la personalidad seria y elegante de la marca.",
    objective: "El trabajo incluyó el desarrollo de historias destacadas para Instagram, alineadas con la identidad de marca, priorizando coherencia visual, claridad del mensaje y reconocimiento en entornos digitales.",
    user: "Illustrator.",
    image: getImagePath("Hambach", "HambachMockup.png"),
    imageAlt: "Hambach"
  },
  // {
  //   id: 4,
  //   number: "Proyecto 4",
  //   title: "KENETSU — Branding Conceptual",
  //   problem: "Concepto de local de sushi necesitaba una identidad visual narrativa que conectara con la estética de Fahrenheit 451 de Ray Bradbury.",
  //   objective: "Crear identidad visual inmersiva que combine storytelling literario con una experiencia de marca cohesiva y memorable.",
  //   user: "Clientes interesados en experiencias gastronómicas conceptuales y literarias.",
  //   image: getImagePath("Kenetsu", "Logo.png"),
  //   imageAlt: "Proyecto KENETSU - Branding Conceptual"
  // }
];

export const Branding: React.FC = () => {
  return (
    <section
      id="branding"
      className="py-20 md:py-28 px-6 bg-white dark:bg-[#171717]/40 transition-colors border-t border-gray-100 dark:border-[#2e2e2e] scroll-mt-20"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionHeader title="Branding" />
        </motion.div>

        <div className="space-y-28">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="last:pb-0"
            >
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? 'md:grid-cols-2' : ''}`}>
                {index % 2 === 0 ? (
                  <>
                    <div className="space-y-6">
                      <span className="font-body text-xs uppercase tracking-[0.2em] text-[#f383f7] font-medium">
                        {project.number}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
                        {project.title}
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            CONCEPTO
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            DISEÑO
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.objective}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            HERRAMIENTAS
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.user}
                          </p>
                        </div>
                        {project.details && (
                          <div>
                            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                              Elementos
                            </h4>
                            <ul className="space-y-1">
                              {project.details.map((detail, idx) => (
                                <li key={idx} className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300 flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full aspect-[4/3] object-contain rounded-2xl"
                        loading="lazy"
                      />
                    </div>

                   {project.id === 1 && (
                  <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-2">
                    <img
                      src={getImagePath("Fruity", "FruityTaste1.jpg")}
                      alt="Fruity 1"
                      className="w-full rounded-xl"
                    />
                    <img
                      src={getImagePath("Fruity", "FruityTaste2.jpg")}
                      alt="Fruity 2"
                      className="w-full rounded-xl"
                    />
                    <img
                      src={getImagePath("Fruity", "FruityTaste3.jpg")}
                      alt="Fruity 3"
                      className="w-full rounded-xl"
                    />
                    <img
                      src={getImagePath("Fruity", "FruityTaste4.jpg")}
                      alt="Fruity 4"
                      className="w-full rounded-xl"
                    />
                  </div>
)}

 {project.id === 3 && (
                    <div className="md:col-span-2 flex gap-4 mt-4">
                      
                      {/* Imagen 40% */}
                      <div className="w-[40%]">
                        <img
                          src={getImagePath("Hambach", "HambachLogo.png")}
                          alt="Hambach Logo"
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>

                      {/* Contenedor 30% + 30% */}
                      <div className="w-[60%] flex gap-4">
                        
                        <div className="w-1/2">
                          <img
                            src={getImagePath("Hambach", "HambachFoto1.jpg")}
                            alt="Hambach 2"
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>

                        <div className="w-1/2">
                          <img
                            src={getImagePath("Hambach", "HambachFoto2.jpg")}
                            alt="Hambach 3"
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>

                      </div>
                    </div>
                  )}
                  </>
                ) : (
                  <>
                    <div className="rounded-2xl overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full aspect-[4/3] object-cover rounded-2xl"
                        loading="lazy"
                      />
                    </div>

                    <div className="space-y-6">
                      <span className="font-body text-xs uppercase tracking-[0.2em] text-[#f383f7] font-medium">
                        {project.number}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
                        {project.title}
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            CONCEPTO
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            DISEÑO
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.objective}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                            HERRAMIENTAS
                          </h4>
                          <p className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300">
                            {project.user}
                          </p>
                        </div>
                        {project.details && (
                          <div>
                            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#f383f7] mb-2">
                              Elementos
                            </h4>
                            <ul className="space-y-1">
                              {project.details.map((detail, idx) => (
                                <li key={idx} className="font-body text-sm leading-relaxed opacity-80 text-gray-700 dark:text-gray-300 flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
