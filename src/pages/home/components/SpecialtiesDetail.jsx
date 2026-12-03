// src/pages/home/components/SpecialtiesDetail.jsx
import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Calendar, ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { especialidadesDetalladas } from '@/data/clinicData';

export default function SpecialtiesDetail() {
  const [activeTab, setActiveTab] = useState(especialidadesDetalladas[0].slug);
  const [selectedProcedure, setSelectedProcedure] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const cleanHash = window.location.hash.replace('#', '');
      const matched = especialidadesDetalladas.find((item) => item.slug === cleanHash);
      if (matched) {
        setActiveTab(matched.slug);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const currentEsp =
    especialidadesDetalladas.find((e) => e.slug === activeTab) || especialidadesDetalladas[0];

  return (
    <section
      aria-labelledby="specialties-detail-title"
      className="relative bg-white py-12 sm:py-16 border-t border-slate-200/70 scroll-mt-16"
    >
      {/* Anclas de navegación para los subitems de Tratamientos */}
      {especialidadesDetalladas.map((esp) => (
        <span
          key={esp.slug}
          id={esp.slug}
          className="absolute -top-20 left-0 pointer-events-none"
          aria-hidden="true"
        />
      ))}

      <div className="w-full px-4 sm:px-8 lg:px-12">
        {/* Cabecera + Selector en una sola franja compacta */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-slate-200/80"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                Especialidades y Procedimientos
              </span>
            </div>

            <h2
              id="specialties-detail-title"
              className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950 leading-[1.12]"
            >
              Atención clínica integral,{' '}
              <span className="text-sky-600">explicada con claridad.</span>
            </h2>
          </div>

          {/* Selector horizontal compacto */}
          <div className="flex flex-wrap items-center gap-2">
            {especialidadesDetalladas.map((esp, idx) => {
              const isActive = esp.slug === activeTab;
              return (
                <button
                  key={esp.slug}
                  type="button"
                  onClick={() => {
                    setActiveTab(esp.slug);
                    window.history.replaceState(null, '', `#${esp.slug}`);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-slate-950 bg-slate-950 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-950'
                  }`}
                >
                  <span className="text-[11px] font-semibold opacity-60 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{esp.navTitle}</span>
                </button>
              );
            })}
          </div>
        </Motion.div>

        {/* Contenido compacto de una sola vista con transición suave */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={currentEsp.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center pt-8"
          >
            {/* Columna Izquierda (5 cols): Imagen de alto fijo + resumen + beneficios en línea */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative h-48 sm:h-54 w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={currentEsp.imagen}
                  alt={currentEsp.titulo}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-sky-600">
                  {currentEsp.navTitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 mt-0.5">
                  {currentEsp.titulo}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                  {currentEsp.descripcion}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-slate-200/80">
                {currentEsp.beneficios.map((texto) => (
                  <span
                    key={texto}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800"
                  >
                    <Check className="w-3.5 h-3.5 text-sky-600 stroke-[2.5] shrink-0" />
                    <span>{texto}</span>
                  </span>
                ))}
              </div>

              <div className="pt-1">
                <Button
                  asChild
                  className="bg-sky-600 hover:bg-sky-700 hover:scale-102 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition-all duration-200 group cursor-pointer h-10 px-4.5"
                >
                  <a href="#contacto" className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 stroke-[2.5]" />
                    <span>Agendar valoración en {currentEsp.navTitle}</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Columna Derecha (7 cols): Cuadrícula 2x2 compacta de procedimientos */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {currentEsp.procedimientos.map((proc, index) => (
                <article
                  key={proc.titulo}
                  onClick={() =>
                    setSelectedProcedure({
                      ...proc,
                      servicioTitulo: currentEsp.titulo,
                      beneficios: currentEsp.beneficios,
                    })
                  }
                  className="group pt-4 border-t border-slate-200/90 flex flex-col justify-between gap-3 cursor-pointer transition-colors hover:border-sky-500"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-slate-300 tabular-nums group-hover:text-sky-600 transition-colors">
                          0{index + 1}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
                          {proc.subtitulo}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold tracking-tight text-slate-950 group-hover:text-sky-600 transition-colors">
                        {proc.titulo}
                      </h4>
                    </div>

                    <ArrowUpRight className="w-4.5 h-4.5 text-slate-300 stroke-[2.2] shrink-0 transition-all duration-200 group-hover:text-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                    {proc.descripcion}
                  </p>

                  <div className="h-28 w-full overflow-hidden rounded-xl bg-slate-100 mt-1">
                    <img
                      src={proc.imagen}
                      alt={proc.titulo}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </article>
              ))}
            </div>
          </Motion.div>
        </AnimatePresence>
      </div>

      {/* Modal limpio de Procedimiento */}
      <Dialog
        open={!!selectedProcedure}
        onOpenChange={(open) => !open && setSelectedProcedure(null)}
      >
        {selectedProcedure && (
          <DialogContent className="sm:max-w-lg p-0 overflow-hidden rounded-2xl border border-slate-200">
            <div className="relative h-52 w-full bg-slate-100">
              <img
                src={selectedProcedure.imagen}
                alt={selectedProcedure.titulo}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <DialogHeader>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  {selectedProcedure.servicioTitulo} · {selectedProcedure.subtitulo}
                </span>
                <DialogTitle className="text-2xl font-black text-slate-950 mt-1">
                  {selectedProcedure.titulo}
                </DialogTitle>
                <DialogDescription className="text-sm text-slate-600 font-medium leading-relaxed mt-2">
                  {selectedProcedure.descripcion}
                </DialogDescription>
              </DialogHeader>

              {selectedProcedure.beneficios && (
                <div className="mt-5 pt-4 border-t border-slate-200/80">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Beneficios clínicos
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {selectedProcedure.beneficios.map((texto) => (
                      <span
                        key={texto}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                      >
                        <Check className="w-3.5 h-3.5 text-sky-600 stroke-[2.5] shrink-0" />
                        <span>{texto}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <DialogFooter className="mt-6 pt-4 border-t border-slate-100 flex sm:justify-between items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedProcedure(null)}
                  className="rounded-xl font-bold text-slate-700 h-10 px-4 cursor-pointer"
                >
                  Cerrar
                </Button>

                <Button
                  asChild
                  onClick={() => setSelectedProcedure(null)}
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl h-10 px-5 cursor-pointer"
                >
                  <a href="#contacto" className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 stroke-[2.5]" />
                    <span>Agendar cita</span>
                  </a>
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
