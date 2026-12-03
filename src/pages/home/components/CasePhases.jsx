// src/pages/home/components/CasePhases.jsx
import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { casosPorFasesData, preguntasFrecuentesData } from '@/data/clinicData';

export default function CasePhases() {
  const [activeCaseId, setActiveCaseId] = useState(casosPorFasesData[0].id);

  const currentCase =
    casosPorFasesData.find((c) => c.id === activeCaseId) || casosPorFasesData[0];

  return (
    <section
      aria-labelledby="case-phases-title"
      className="bg-white py-12 sm:py-16 border-t border-slate-200/70"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start"
        >
          {/* ========================================================
              COLUMNA IZQUIERDA (7 cols): Metodología por Fases Compacta
             ======================================================== */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                  Metodología Clínica
                </span>
              </div>

              <h2
                id="case-phases-title"
                className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950 leading-[1.12]"
              >
                Fases de cada caso,{' '}
                <span className="text-sky-600">proceso paso a paso.</span>
              </h2>
            </div>

            {/* Selector compacto de los 5 casos documentados */}
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-200/80">
              {casosPorFasesData.map((caso) => {
                const isActive = currentCase.id === caso.id;
                return (
                  <button
                    key={caso.id}
                    type="button"
                    onClick={() => setActiveCaseId(caso.id)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'border-slate-950 bg-slate-950 text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-950'
                    }`}
                  >
                    <span className="opacity-60 tabular-nums">{caso.numero}</span>
                    <span>{caso.area}</span>
                  </button>
                );
              })}
            </div>

            {/* Detalle y las 3 fases en una sola franja limpia */}
            <AnimatePresence mode="wait">
              <Motion.div
                key={currentCase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-sky-600">
                      CASO {currentCase.numero} · {currentCase.area}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 mt-0.5">
                      {currentCase.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      {currentCase.resumen}
                    </p>
                  </div>

                  <div className="sm:max-w-xs sm:border-l sm:border-slate-200/80 sm:pl-4 shrink-0">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Tratamiento realizado
                    </span>
                    <p className="text-xs font-bold text-slate-800 leading-snug mt-0.5">
                      {currentCase.tratamiento}
                    </p>
                  </div>
                </div>

                {/* Las 3 Fases tipográficas limpias */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200/80">
                  {currentCase.fases.map((fase) => (
                    <div key={fase.numero} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
                          Fase {fase.numero} · {fase.etapa}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-slate-950">
                        {fase.titulo}
                      </h4>

                      <p className="text-xs font-medium text-slate-600 leading-relaxed">
                        {fase.descripcion}
                      </p>
                    </div>
                  ))}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>

          {/* ========================================================
              COLUMNA DERECHA (5 cols): Preguntas Frecuentes en la misma vista
             ======================================================== */}
          <div className="lg:col-span-5 lg:pl-8 xl:pl-10 lg:border-l lg:border-slate-200/80 flex flex-col gap-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                    Preguntas Frecuentes
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 leading-[1.12]">
                  Dudas comunes <span className="text-sky-600">resueltas.</span>
                </h3>
              </div>

              <Button
                asChild
                size="sm"
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs h-9 px-3.5 shrink-0"
              >
                <a href="#contacto" className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Consultar</span>
                </a>
              </Button>
            </div>

            <div className="border-t border-slate-200/80">
              <Accordion type="single" collapsible defaultValue="faq-1" className="w-full">
                {preguntasFrecuentesData.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="py-3.5 text-sm sm:text-base font-bold text-slate-950">
                      {faq.pregunta}
                    </AccordionTrigger>
                    <AccordionContent className="pb-3.5 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                      {faq.respuesta}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
