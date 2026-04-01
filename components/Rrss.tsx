import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

export const Rrss: React.FC = () => (
  <section
    id="rrss"
    className="py-20 md:py-28 px-6"
    style={{ backgroundColor: 'hsl(var(--dark-section))', color: 'hsl(var(--dark-section-foreground))' }}
  >
    <div className="container mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <SectionHeader title="Redes Sociales" />
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="font-body text-xs text-[#f383f7] uppercase tracking-[0.2em] text-primary font-medium">Diseño de piezas gráficas</span>
            <h3 className="font-display text-2xl md:text-3xl font-semibold">Oceanic Logística Internacional</h3>

            <div className="space-y-4">
              <div>
                <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">CONCEPTO</h4>
                <p className="font-body text-sm leading-relaxed opacity-80">Composición de contenido visual para redes sociales (Instagram y LinkedIn) alineado a la identidad de la marca. Incorporo herramientas de inteligencia artificial para traducir contenidos al inglés y generar textos e imágenes que aseguren coherencia en cada pieza.</p>
              </div>
              <div>
                <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">DISEÑO</h4>
                <p className="font-body text-sm leading-relaxed opacity-80">Las piezas se desarrollan en base a un sistema visual predefinido (manual de marca proporcionado), respetando tipografías, paleta cromática y lineamientos gráficos establecidos. El enfoque está puesto en lograr composiciones claras, funcionales y visualmente atractivas, manteniendo consistencia en todos los canales digitales.</p>
              </div>
              <div>
                <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">HERRAMIENTAS</h4>
                <p className="font-body text-sm leading-relaxed opacity-80">Illustrator, Photoshop y generación de imágenes y textos con IA.</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden">
            <img 
                src={new URL('../images/newImages/MockupOceanic.png', import.meta.url).href}
                alt="Oceanic Mockup"
                className="w-full h-full object-contain"
              />
            </div>
            
        </div>      
      </motion.article>

       {/* Carrusel de imágenes */}
        <div className=" flex gap-2 overflow-hidden">
          
          <div className="w-1/3">
            <img
              src={new URL('../images/newImages/OceanicCarr1.jpg', import.meta.url).href}
              alt="Oceanic 1"
              className="w-full aspect-square object-contain rounded-lg"
            />
          </div>

          <div className="w-1/3">
            <img
              src={new URL('../images/newImages/OceanicCarr2.jpg', import.meta.url).href}
              alt="Oceanic 2"
              className="w-full aspect-square object-contain rounded-lg"
            />
          </div>

          <div className="w-1/3">
            <img
              src={new URL('../images/newImages/OceanicCarr3.jpg', import.meta.url).href}
              alt="Oceanic 3"
              className="w-full aspect-square object-contain rounded-lg"
            />
          </div>

        </div>
    </div>
  </section>
);