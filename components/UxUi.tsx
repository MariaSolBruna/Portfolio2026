import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

export const UxUi: React.FC = () => {
  return (
    <section
      id="uxui"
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
          <SectionHeader title="UX UI" />
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            <div className="space-y-6 h-full">
              <span className="font-body text-xs text-[#f383f7] uppercase tracking-[0.2em] text-primary font-medium">Rol: UX UI designer</span>
              <h3 className="font-display text-2xl md:text-3xl font-semibold">APRENDIA - App para estudiantes</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">Problema</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">Las múltiples plataformas y aplicaciones que se utilizan como canales de información y de cursada virtual para las diferentes materias dentro de una carrera o curso, lleva a que los alumnos no puedan tener centralizado en un solo lugar toda la información referente a su actividad de cursada. Esto genera: 
                    <br></br>
                    • Dificultad para encontrar información
                     <br></br>
                    • Falta de centralización de funciones
                     <br></br>
                    • Pérdida de tiempo y confusión
</p>
                </div>
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">Objetivo</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">Centralizar recursos, reducir la dispersión de información y mejorar la interacción y organización académica.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">★ Logros</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">La app centraliza la experiencia académica, optimiza el acceso a la información y mejora la organización y comunicación del estudiante mediante una interfaz clara e intuitiva.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-full">
              <img 
                src={new URL('../images/newImages/AprendiaFlowchart.svg', import.meta.url).href}
                alt="APRENDIA App Mockup"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mt-10">
            <img 
                src={new URL('../images/newImages/AprendiaMockup2.svg', import.meta.url).href}
                alt="Descripción"
                className="w-full h-auto"
            />
            </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* <div className="order-2 md:order-1 rounded-2xl overflow-hidden">
              <div className="w-full aspect-[4/3] bg-gray-200 dark:bg-[#262626]">

              </div>
            </div> */}

            <div className="rounded-2xl overflow-hidden h-full">
              <img 
                src={new URL('../images/newImages/ScalyMockup.png', import.meta.url).href}
                alt="SCALY App Mockup"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="order-1 md:order-2 space-y-6">
              <span className="font-body text-xs text-[#f383f7] uppercase tracking-[0.2em] text-primary font-medium">Rol: Graphic & UI designer</span>
              <h3 className="font-display text-2xl md:text-3xl font-semibold">SCALY - LegalTech para empresas en USA</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">Problema</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">El e-commerce recibía tráfico proveniente de anuncios, pero presentaba una baja tasa de conversión: muchos usuarios visitaban el sitio sin completar el pago. El desafío era mejorar la claridad de la propuesta, generar confianza y optimizar el flujo de compra para que más usuarios finalicen la contratación del servicio.</p>
                </div>
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">Objetivo</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">Rediseñar el e-commerce de una plataforma all-in-one en EE. UU. para optimizar la experiencia de compra, mejorar la medición de conversiones (Google y Meta) y aumentar la finalización de pagos en Stripe.</p>
                </div>
                <div>
                  <h4 className="font-display text-sm text-[#f383f7] font-semibold uppercase tracking-wider text-primary mb-2">★ Logros</h4>
                  <p className="font-body text-sm leading-relaxed opacity-80">Desarrollé un UI Kit escalable con componentes reutilizables que mejoraron la consistencia visual y optimizaron la eficiencia entre diseño y producto.</p>
                </div>
              </div>

              {/* <div>
                <p className="font-display text-xs text-[#f383f7] uppercase tracking-wider mb-3 opacity-100">Paleta de colores</p>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#1B2444' }} title="Navy" />
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#F5D623' }} title="Yellow" />
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#E53E3E' }} title="Red" />
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#38A169' }} title="Green" />
                  <div className="w-8 h-8 rounded-lg bg-foreground/10" title="Light" />
                </div>
              </div> */}
               </div>
          </div>

          <div className="mt-10" >
            <img 
                src={new URL('../images/newImages/ScalyUIKIT.svg', import.meta.url).href}
                alt="Descripción"
                className="w-full h-auto" 
            />
            </div>
        </motion.article>
      </div>
    </section>
  );
};