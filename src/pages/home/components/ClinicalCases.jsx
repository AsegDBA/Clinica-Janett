// src/pages/home/components/ClinicalCases.jsx
import { useState, useRef, useCallback, useMemo } from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const clinicalCasesData = [
  {
    id: 'caso-01',
    category: 'Diseño de Sonrisa',
    duration: '3 citas',
    title: 'Carillas cerámicas sin desgaste excesivo',
    description: 'Mejora de forma, simetría y color con porcelana fina de acabado natural.',
    beforeImage:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    alt: 'Resultado clínico de diseño de sonrisa y carillas cerámicas',
  },
  {
    id: 'caso-02',
    category: 'Ortodoncia Invisible',
    duration: '8 meses',
    title: 'Alineadores transparentes para apiñamiento',
    description: 'Dientes alineados y mordida corregida de forma discreta y sin brackets.',
    beforeImage:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    alt: 'Alineación de dientes mediante ortodoncia invisible',
  },
  {
    id: 'caso-03',
    category: 'Implantes Dentales',
    duration: '4 meses',
    title: 'Reemplazo fijo de molar perdido',
    description: 'Recuperación de la fuerza al masticar con pieza biocompatible y fija.',
    beforeImage:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    alt: 'Rehabilitación funcional con implante dental',
  },
  {
    id: 'caso-04',
    category: 'Salud Periodontal',
    duration: '2 citas',
    title: 'Limpieza profunda y cuidado gingival',
    description: 'Alivio del sangrado e inflamación para devolver firmeza y salud a las encías.',
    beforeImage:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    alt: 'Tratamiento de encías y salud periodontal',
  },
  {
    id: 'caso-05',
    category: 'Rehabilitación Oral',
    duration: '5 citas',
    title: 'Reconstrucción por desgaste severo',
    description: 'Recuperación de la altura y comodidad dental afectada por el bruxismo.',
    beforeImage:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    alt: 'Reconstrucción oclusal y estética dental',
  },
  {
    id: 'caso-06',
    category: 'Blanqueamiento Clínico',
    duration: '1 cita',
    title: 'Aclaramiento dental seguro en consultorio',
    description: 'Dientes más blancos y brillantes cuidando el esmalte sin causar sensibilidad.',
    beforeImage:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    alt: 'Blanqueamiento dental estético en consultorio',
  },
  {
    id: 'caso-07',
    category: 'Cierre de Diastemas',
    duration: '1 cita',
    title: 'Cierre estético de espacio frontal',
    description: 'Unión armoniosa entre dientes centrales con resina compuesta en una sola sesión.',
    beforeImage:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    alt: 'Cierre estético de diastemas',
  },
  {
    id: 'caso-08',
    category: 'Estética Gingival',
    duration: '1 cita',
    title: 'Gingivoplastia y armonía de encías',
    description: 'Contorno de encías suave para lucir dientes más amplios y proporcionados.',
    beforeImage:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    alt: 'Tratamiento de estética y contorno gingival',
  },
];

export default function ClinicalCases() {
  const [selectedId, setSelectedId] = useState(clinicalCasesData[0].id);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const mainCase = useMemo(
    () => clinicalCasesData.find((c) => c.id === selectedId) ?? clinicalCasesData[0],
    [selectedId]
  );

  // 7 casos laterales para igualar el alto del centro sin desbordar ni provocar scroll
  const sideCases = useMemo(
    () => clinicalCasesData.filter((c) => c.id !== selectedId).slice(0, 7),
    [selectedId]
  );

  const updateSliderPosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min((x / rect.width) * 100, 95));
    setSliderPosition(percent);
  }, []);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderPosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(5, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(95, prev + 5));
    }
  };

  return (
    <section
      id="casos-clinicos"
      aria-labelledby="cases-title"
      className="bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        {/* Retícula con items-stretch para nivelar alturas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* ========================================================
              COLUMNA 1 (Izquierda - 3 cols): Centrada verticalmente
             ======================================================== */}
          <div className="lg:col-span-3 flex flex-col justify-center gap-6 py-2">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                  Resultados Reales
                </span>
              </div>

              <h2
                id="cases-title"
                className="text-3xl sm:text-4xl xl:text-5xl font-black tracking-tight text-slate-950 leading-[1.12]"
              >
                Historias reales, <br />
                <span className="text-sky-600">sonrisas recuperadas.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-slate-600">
                Desliza sobre la fotografía central para comparar la evolución clínica entre el
                estado inicial y el resultado definitivo.
              </p>
            </div>

            {/* Contador de casos */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/50 px-3.5 py-3 shadow-2xs">
                <span className="block text-2xl font-black text-sky-600">
                  {clinicalCasesData.length}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Casos documentados
                </span>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/50 px-3.5 py-3 shadow-2xs">
                <span className="block text-2xl font-black text-sky-600">100%</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Pacientes reales
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================
              COLUMNA 2 (Centro - 5 cols): Visor Interactivo
             ======================================================== */}
          <article className="lg:col-span-5 flex flex-col justify-between bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs h-full">
            {/* Título y metadatos */}
            <div className="mb-3.5 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                <span>{mainCase.category}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 font-medium">{mainCase.duration}</span>
              </div>

              <h3 className="mt-1 text-lg sm:text-xl font-black tracking-tight text-slate-950 leading-snug">
                {mainCase.title}
              </h3>

              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {mainCase.description}
              </p>
            </div>

            {/* Visor interactivo con clases canónicas de Tailwind */}
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label={`Comparador de antes y después: ${mainCase.title}`}
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={Math.round(sliderPosition)}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative flex-1 min-h-95 sm:min-h-110 w-full overflow-hidden rounded-xl bg-slate-200 select-none cursor-ew-resize shadow-2xs touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <img
                src={mainCase.afterImage}
                alt={`${mainCase.alt} - Después`}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none"
              />
              <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider pointer-events-none">
                Después
              </span>

              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={mainCase.beforeImage}
                  alt={`${mainCase.alt} - Antes`}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                  Antes
                </span>
              </div>

              <div
                className="absolute inset-y-0 w-0.5 bg-white shadow-md pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sky-600 shadow-md border border-slate-200 text-xs font-bold">
                  ↔
                </div>
              </div>
            </div>

            {/* CTA Inferior con shadcn Button */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold text-slate-950">
                  ¿Presentas un caso similar?
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Diagnóstico y valoración digital
                </span>
              </div>

              <Button
                asChild
                className="bg-sky-600 hover:bg-sky-700 hover:scale-103 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-600/25 transition-all duration-200 group cursor-pointer shrink-0 h-auto px-4.5 py-2.5"
              >
                <a href="#contacto" className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 stroke-[2.5] group-hover:scale-110 transition-transform duration-200" />
                  <span>Agendar cita</span>
                </a>
              </Button>
            </div>
          </article>

          {/* ========================================================
              COLUMNA 3 (Derecha - 4 cols): Lista Lateral Nivelada
             ======================================================== */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Otros tratamientos realizados
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
              {sideCases.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setSliderPosition(50);
                  }}
                  className={`group relative flex flex-1 items-center gap-3 px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                    i !== 0 ? 'border-t border-slate-100' : ''
                  } hover:bg-sky-50/60`}
                >
                  <span className="absolute left-0 top-0 h-full w-0.5 bg-transparent group-hover:bg-sky-600 transition-colors" />

                  <div className="relative w-16 h-13 sm:w-18 sm:h-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <img
                      src={item.afterImage}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-center min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 truncate">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400 shrink-0">
                        {item.duration}
                      </span>
                    </div>

                    <h4 className="mt-0.5 text-xs sm:text-sm font-bold leading-snug text-slate-950 truncate group-hover:text-sky-600 transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                  </div>

                  <ChevronRight className="w-4 h-4 shrink-0 text-slate-300 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
