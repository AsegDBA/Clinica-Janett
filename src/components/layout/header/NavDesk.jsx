// src/components/layout/header/NavDesk.jsx
import { useState, useEffect, useRef } from 'react';
import { Calendar } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../../ui/navigation-menu';
import { Button } from '../../ui/button';
import { menuStructure, getSlug, getActiveCategory } from '../../../data/navData';

// Secciones principales en orden de aparición en el DOM
const MAIN_SECTIONS = ['inicio', 'tratamientos', 'nosotros', 'casos-clinicos', 'contacto'];

// Subsecciones para resaltar también el subitem activo cuando está en pantalla
const SUB_SECTIONS = [
  'ortodoncia-invisible',
  'implantes-dentales',
  'diseno-de-sonrisa',
  'blanqueamiento-dental',
  'odontologia-integral',
  'dra-janet-equipo',
  'nuestras-instalaciones',
  'tecnologia-3d',
];

export default function NavDesk({ currentHash }) {
  const [activeHash, setActiveHash] = useState(currentHash || '#inicio');
  const manualScrollTimeoutRef = useRef(null);
  const isManualScrollingRef = useRef(false);

  // Sincroniza cuando currentHash cambia externamente (ej. clic en logo o enlaces externos)
  useEffect(() => {
    if (currentHash) {
      setActiveHash(currentHash);
    } else if (window.scrollY < 150) {
      setActiveHash('#inicio');
    }
  }, [currentHash]);

  // ScrollSpy en tiempo real mediante IntersectionObserver + cálculo de posición en viewport
  useEffect(() => {
    const evaluateActiveSection = () => {
      if (isManualScrollingRef.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 1. Parte superior de la página -> #inicio
      if (scrollY < viewportHeight * 0.35) {
        setActiveHash((prev) => (prev !== '#inicio' ? '#inicio' : prev));
        return;
      }

      // 2. Final de la página -> #contacto
      if (scrollY + viewportHeight >= docHeight - 80) {
        setActiveHash((prev) => (prev !== '#contacto' ? '#contacto' : prev));
        return;
      }

      // Punto de lectura del usuario (32% desde el borde superior del viewport)
      const triggerLine = viewportHeight * 0.32;

      // 3. Revisar primero si alguna subsección específica (ej. #dra-janet-equipo, #nuestras-instalaciones, #tecnologia-3d) está activa
      for (let i = SUB_SECTIONS.length - 1; i >= 0; i--) {
        const subId = SUB_SECTIONS[i];
        const el = document.getElementById(subId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine && rect.bottom > triggerLine) {
            const nextHash = `#${subId}`;
            setActiveHash((prev) => (prev !== nextHash ? nextHash : prev));
            return;
          }
        }
      }

      // 4. Evaluar las secciones principales en orden inverso para detectar la sección actual
      let matchedSection = 'inicio';
      for (let i = MAIN_SECTIONS.length - 1; i >= 0; i--) {
        const id = MAIN_SECTIONS[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            matchedSection = id;
            break;
          }
        }
      }

      const nextHash = `#${matchedSection}`;
      setActiveHash((prev) => (prev !== nextHash ? nextHash : prev));
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          evaluateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    // IntersectionObserver para disparar evaluación en cada cruce de umbral de sección
    const observer = new IntersectionObserver(
      () => {
        evaluateActiveSection();
      },
      {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    [...MAIN_SECTIONS, ...SUB_SECTIONS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    evaluateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (manualScrollTimeoutRef.current) {
        clearTimeout(manualScrollTimeoutRef.current);
      }
    };
  }, []);

  const handleNavClick = (hash) => {
    isManualScrollingRef.current = true;
    setActiveHash(hash);
    if (manualScrollTimeoutRef.current) {
      clearTimeout(manualScrollTimeoutRef.current);
    }
    manualScrollTimeoutRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 850);
  };

  const activeCategory = getActiveCategory(activeHash);
  const currentCleanHash = (activeHash || '').replace('#', '');

  return (
    <div className="hidden xl:flex items-center gap-4 shrink-0">
      <NavigationMenu className="shrink-0">
        <NavigationMenuList className="gap-2">
          {menuStructure.map((menu) => {
            const parentSlug = getSlug(menu.title);
            const isActiveParent = menu.title === activeCategory;
            const hasSubitems = menu.subitems && menu.subitems.length > 0;

            // Enlaces directos (Inicio, Casos Clínicos, Contacto)
            if (!hasSubitems) {
              return (
                <NavigationMenuItem key={parentSlug} className="relative shrink-0">
                  <NavigationMenuLink asChild>
                    <a
                      href={`#${parentSlug}`}
                      onClick={() => handleNavClick(`#${parentSlug}`)}
                      className={`relative inline-flex items-center justify-center h-10 px-3.5 text-sm lg:text-base tracking-wide whitespace-nowrap transition-colors duration-150 cursor-pointer rounded-xl bg-slate-900/0 hover:bg-slate-900/5 
                      after:content-[''] after:absolute after:-bottom-2.5 after:left-3 after:right-3 after:h-1 after:bg-sky-600 after:rounded-full after:origin-center after:transition-transform after:duration-200 after:ease-out
                      ${
                        isActiveParent
                          ? 'after:scale-x-100 font-bold text-sky-700 bg-slate-900/5'
                          : 'after:scale-x-0 hover:after:scale-x-100 font-semibold text-slate-900'
                      }`}
                    >
                      <span className="inline-grid [grid-template-areas:'stack'] items-center justify-center">
                        <span className="[grid-area:stack] invisible font-bold pointer-events-none select-none">
                          {menu.title}
                        </span>
                        <span
                          className={`[grid-area:stack] transition-all duration-200 ease-out ${
                            isActiveParent
                              ? 'font-bold'
                              : 'font-semibold group-hover/trigger:font-bold'
                          }`}
                        >
                          {menu.title}
                        </span>
                      </span>
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            }

            // Enlaces con menú desplegable (Tratamientos, Nosotros)
            return (
              <NavigationMenuItem key={parentSlug} className="relative shrink-0">
                <NavigationMenuTrigger
                  onClick={() => {
                    handleNavClick(`#${parentSlug}`);
                    window.location.hash = `#${parentSlug}`;
                  }}
                  className={`h-10! px-3.5! rounded-xl! bg-transparent! hover:bg-slate-900/5! data-[state=open]:bg-slate-900/5! text-slate-900 text-sm lg:text-base tracking-wide whitespace-nowrap transition-colors duration-150 cursor-pointer
                  after:content-[''] after:absolute after:-bottom-2.5 after:left-3 after:right-3 after:h-1 after:bg-sky-600 after:rounded-full after:origin-center after:transition-transform after:duration-200 after:ease-out
                  ${
                    isActiveParent
                      ? 'after:scale-x-100 text-sky-700 bg-slate-900/5!'
                      : 'after:scale-x-0 hover:after:scale-x-100 data-[state=open]:after:scale-x-100'
                  }`}
                >
                  <span className="inline-grid [grid-template-areas:'stack'] items-center justify-center">
                    <span className="[grid-area:stack] invisible font-bold pointer-events-none select-none">
                      {menu.title}
                    </span>
                    <span
                      className={`[grid-area:stack] transition-all duration-200 ease-out ${
                        isActiveParent
                          ? 'font-bold'
                          : 'font-semibold group-hover/trigger:font-bold group-data-[state=open]/trigger:font-bold'
                      }`}
                    >
                      {menu.title}
                    </span>
                  </span>
                </NavigationMenuTrigger>

                <NavigationMenuContent className="bg-transparent! p-0! border-0! shadow-none! mt-5!">
                  <ul className="flex flex-col gap-0 w-64 p-1.5 bg-white rounded-2xl shadow-2xl border border-slate-200 text-slate-800">
                    {menu.subitems.map((subitem) => {
                      const subSlug = getSlug(subitem);
                      const isSubActive = currentCleanHash === subSlug;

                      return (
                        <li key={subSlug} className="w-full">
                          <NavigationMenuLink asChild>
                            <a
                              href={`#${subSlug}`}
                              onClick={() => handleNavClick(`#${subSlug}`)}
                              className={`group/sub block w-full select-none rounded-xl px-4 py-2.5 text-sm leading-tight whitespace-nowrap no-underline outline-none transition-all duration-200 ease-out cursor-pointer ${
                                isSubActive
                                  ? 'bg-sky-50 text-sky-700 font-bold'
                                  : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700 focus:bg-sky-50 focus:text-sky-700'
                              }`}
                            >
                              <span className="inline-grid [grid-template-areas:'stack'] items-center pointer-events-none">
                                <span className="[grid-area:stack] invisible font-bold select-none">
                                  {subitem}
                                </span>
                                <span
                                  className={`[grid-area:stack] transition-all duration-200 ease-out ${
                                    isSubActive
                                      ? 'font-bold [text-shadow:0_0_0.6px_currentColor]'
                                      : 'font-medium group-hover/sub:font-bold group-hover/sub:[text-shadow:0_0_0.6px_currentColor]'
                                  }`}
                                >
                                  {subitem}
                                </span>
                              </span>
                            </a>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      <Button
        asChild
        className="bg-sky-600 text-white font-bold h-10 px-5 text-sm sm:text-base rounded-xl shadow-md border border-transparent hover:bg-sky-700 hover:scale-103 active:scale-95 transition-all duration-200 group shrink-0 transform-gpu cursor-pointer select-none"
      >
        <a
          href="#contacto"
          onClick={() => handleNavClick('#contacto')}
          className="flex items-center gap-2"
        >
          <Calendar className="w-4.5 h-4.5 shrink-0 stroke-[2.5] transition-transform duration-200 group-hover:scale-110" />
          <span>Agendar Cita</span>
        </a>
      </Button>
    </div>
  );
}
