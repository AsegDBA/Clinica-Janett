// src/pages/home/components/AboutUs.jsx
import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Calendar, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { doctoraData, instalacionesData, tecnologia3DData } from '@/data/clinicData';

export default function AboutUs() {
  const [subView, setSubView] = useState('instalaciones');

  // Sincroniza automáticamente si el usuario hace clic en #nuestras-instalaciones o #tecnologia-3d en el menú
  useEffect(() => {
    const syncSubView = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'tecnologia-3d') {
        setSubView('tecnologia');
      } else if (hash === 'nuestras-instalaciones') {
        setSubView('instalaciones');
      }
    };

    syncSubView();
    window.addEventListener('hashchange', syncSubView);
    return () => window.removeEventListener('hashchange', syncSubView);
  }, []);

  return (
    <section
      id="nosotros"
      aria-labelledby="about-title"
      className="relative bg-white py-12 sm:py-16 border-t border-slate-200/70 scroll-mt-16"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 flex flex-col gap-12 sm:gap-14">
        {/* ========================================================
            ZONA 1: Dra. Janet & Equipo (#dra-janet-equipo) — Vista compacta
           ======================================================== */}
        <Motion.div
          id="dra-janet-equipo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center"
        >
          {/* Retrato con altura controlada (sin aspect-ratio que escale con el zoom) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="relative h-76 sm:h-88 w-full overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={doctoraData.imagen}
                alt={`${doctoraData.titulo} - ${doctoraData.subtitulo}`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex items-baseline justify-between px-0.5">
              <div>
                <p className="text-base sm:text-lg font-black tracking-tight text-slate-950">
                  {doctoraData.titulo}
                </p>
                <p className="text-[11px] font-bold uppercase tracking-widest text-sky-600">
                  {doctoraData.subtitulo}
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-400">Oaxaca de Juárez</span>
            </div>
          </div>

          {/* Información sintetizada de la Doctora (8 columnas) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                  Nosotros · Dirección Clínica
                </span>
              </div>

              <h2
                id="about-title"
                className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950 leading-[1.12]"
              >
                Odontología cercana,{' '}
                <span className="text-sky-600">ética y personalizada.</span>
              </h2>

              <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-slate-600">
                {doctoraData.descripcion} {doctoraData.filosofia}
              </p>
            </div>

            {/* Credenciales Oficiales en 3 columnas compactas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200/80">
              {doctoraData.credenciales.map((cred) => (
                <div key={cred.id} className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
                    {cred.etiqueta}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {cred.texto}
                  </p>
                </div>
              ))}
            </div>

            {/* Compromisos y Áreas de Atención en dos columnas limpias sin cajas */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Nuestro compromiso
                </span>
                <ul className="grid grid-cols-1 gap-1.5">
                  {doctoraData.compromisos.map((comp) => (
                    <li
                      key={comp}
                      className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <Check className="w-3.5 h-3.5 text-sky-600 stroke-[2.5] shrink-0" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-7 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    8 Áreas de atención
                  </span>
                  <a
                    href="#tratamientos"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group"
                  >
                    <span>Ver tratamientos</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {doctoraData.areasAtencion.map((area) => (
                    <span
                      key={area}
                      className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-1.5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Motion.div>

        {/* ========================================================
            ZONA 2: Instalaciones (#nuestras-instalaciones) y Tecnología 3D (#tecnologia-3d)
            Unificadas en un bloque compacto para evitar exceso de scroll vertical
           ======================================================== */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative pt-10 border-t border-slate-200/80"
        >
          {/* Anclas de navegación del submenú Nosotros */}
          <span
            id="nuestras-instalaciones"
            className="absolute -top-20 left-0 pointer-events-none"
            aria-hidden="true"
          />
          <span
            id="tecnologia-3d"
            className="absolute -top-20 left-0 pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                Entorno Clínico e Innovación
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 mt-0.5">
                {subView === 'instalaciones'
                  ? 'Nuestras instalaciones en Oaxaca'
                  : 'Tecnología 3D y precisión clínica'}
              </h3>
            </div>

            {/* Selector rápido entre Instalaciones y Tecnología 3D */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSubView('instalaciones');
                  window.history.replaceState(null, '', '#nuestras-instalaciones');
                }}
                className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  subView === 'instalaciones'
                    ? 'border-slate-950 bg-slate-950 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-950'
                }`}
              >
                Nuestras Instalaciones
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubView('tecnologia');
                  window.history.replaceState(null, '', '#tecnologia-3d');
                }}
                className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  subView === 'tecnologia'
                    ? 'border-slate-950 bg-slate-950 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-950'
                }`}
              >
                Tecnología 3D
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {subView === 'instalaciones' ? (
              <Motion.div
                key="instalaciones"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {instalacionesData.map((inst) => (
                  <article key={inst.id} className="group flex flex-col gap-3">
                    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={inst.imagen}
                        alt={inst.titulo}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
                          {inst.categoria}
                        </span>
                        <span className="text-xs font-black text-slate-300 tabular-nums">
                          {inst.numero}
                        </span>
                      </div>

                      <h4 className="text-base font-bold tracking-tight text-slate-950">
                        {inst.titulo}
                      </h4>

                      <p className="text-xs font-medium text-slate-600 leading-relaxed">
                        {inst.descripcion}
                      </p>
                    </div>
                  </article>
                ))}
              </Motion.div>
            ) : (
              <Motion.div
                key="tecnologia"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {tecnologia3DData.map((tech) => (
                  <div
                    key={tech.id}
                    className="pt-4 border-t border-slate-200/90 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
                          {tech.etiqueta}
                        </span>
                        <span className="text-sm font-black text-slate-300 tabular-nums">
                          {tech.paso}
                        </span>
                      </div>

                      <h4 className="text-base font-bold tracking-tight text-slate-950">
                        {tech.titulo}
                      </h4>

                      <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                        {tech.descripcion}
                      </p>
                    </div>

                    <div className="pt-2">
                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group"
                      >
                        <Calendar className="w-3.5 h-3.5 stroke-[2.3]" />
                        <span>Solicitar valoración</span>
                      </a>
                    </div>
                  </div>
                ))}
              </Motion.div>
            )}
          </AnimatePresence>
        </Motion.div>
      </div>
    </section>
  );
}
