// src/components/common/AsistenteFlotante.jsx
/* Asistente flotante: el avatar vive POR ENCIMA de la página, sin recuadro ni globo.
   - Al cargar aparece abajo a la derecha, saluda y se retira solo.
   - Si el usuario pulsa el botón flotante se queda fijo, con una barra para escribir o hablar. */
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mic, Send, Volume2, VolumeX, ArrowRight, X } from 'lucide-react';
import { responderConModelo } from '../../lib/asistenteModelo';

const SALUDO_FLOTANTE =
  '¡Hola! Bienvenida a la Clínica Dra. Janet. Estoy aquí para resolver todas tus dudas sobre nuestros tratamientos dentales. Si deseas que me mantenga contigo mientras navegas, presiona el botón azul de aquí abajo.';

const AVISO_ENTRENAMIENTO =
  'Todavía estoy en proceso de entrenamiento, por eso aún no puedo responder tus preguntas. Muy pronto estaré lista; mientras tanto explora nuestros servicios o escríbenos desde Contacto.';
const AVISO_ERROR_MODELO =
  'No pude consultar el modelo en este momento. Intenta de nuevo en unos segundos.';

const MAPA_SECCION = {
  servicios: { href: '#tratamientos', label: 'Ver tratamientos' },
  casos: { href: '#casos-clinicos', label: 'Ver casos clínicos' },
  nosotros: { href: '#nosotros', label: 'Conocer a la Dra. Janet' },
  contacto: { href: '#contacto', label: 'Ir a contacto y citas' },
};

const SUGERENCIAS_RAPIDAS = ['Implantes', 'Diseño de sonrisa', 'Dra. Janet', 'Agendar cita'];

const obtenerAvatar = () =>
  window.Avatar || (typeof globalThis.Avatar !== 'undefined' ? globalThis.Avatar : null);

export default function AsistenteFlotante() {
  const [fijado, setFijado] = useState(false);
  const [visible, setVisible] = useState(true);
  const [q, setQ] = useState('');
  const [pensando, setPensando] = useState(false);
  const [texto, setTexto] = useState('');
  const [accionSeccion, setAccionSeccion] = useState(null);
  const [mudo, setMudo] = useState(false);
  const [escuchando, setEscuchando] = useState(false);

  const avatarRef = useRef(null);
  const ocultar = useRef(0);
  const limpiar = useRef(0);
  const fijadoRef = useRef(false);
  fijadoRef.current = fijado;

  useEffect(() => {
    let vivo = true;
    let reintento = 0;

    const iniciarAvatar = () => {
      const AvatarGlobal = obtenerAvatar();
      if (!AvatarGlobal || !avatarRef.current) {
        if (vivo) {
          reintento = setTimeout(iniciarAvatar, 80);
        }
        return;
      }

      AvatarGlobal.mount(avatarRef.current);
      setMudo(!!AvatarGlobal.muted);

      const saludar = () => AvatarGlobal.speak(SALUDO_FLOTANTE);

      // Si el navegador bloquea el audio inicial hasta que haya interacción, repite el saludo al primer clic
      const alPrimerClic = () => {
        window.removeEventListener('pointerdown', alPrimerClic);
        if (AvatarGlobal.bloqueado) {
          AvatarGlobal.bloqueado = false;
          saludar();
        }
      };
      window.addEventListener('pointerdown', alPrimerClic);

      Promise.resolve(AvatarGlobal.toon && AvatarGlobal.toon.carga)
        .catch(() => {})
        .then(() => {
          if (!vivo) return;
          setTimeout(() => {
            if (!vivo) return;
            if (AvatarGlobal.toon) {
              AvatarGlobal.toon.mirarAlFrente = true;
            }
            AvatarGlobal.expr('feliz');

            AvatarGlobal.speak(
              SALUDO_FLOTANTE,
              (durSeg) => {
                if (!vivo) return;
                if (AvatarGlobal.toon && AvatarGlobal.toon.saludar) {
                  AvatarGlobal.toon.saludar();
                }

                const ms = Math.max(14000, (durSeg || 14) * 1000 + 1200);
                clearTimeout(ocultar.current);
                ocultar.current = setTimeout(() => {
                  if (AvatarGlobal.toon) AvatarGlobal.toon.mirarAlFrente = false;
                  if (!fijadoRef.current) setVisible(false);
                }, ms);
              },
              () => {
                if (!vivo) return;
                if (AvatarGlobal.toon) {
                  AvatarGlobal.toon.mirarAlFrente = false;
                }
                AvatarGlobal.expr('neutral');

                clearTimeout(ocultar.current);
                ocultar.current = setTimeout(() => {
                  if (!fijadoRef.current) setVisible(false);
                }, 1500);
              }
            );
          }, 500);
        });
    };

    iniciarAvatar();

    return () => {
      vivo = false;
      clearTimeout(reintento);
      clearTimeout(ocultar.current);
      clearTimeout(limpiar.current);
    };
  }, []);

  const alternar = () => {
    const AvatarGlobal = obtenerAvatar();
    clearTimeout(ocultar.current);
    if (fijado) {
      setFijado(false);
      setVisible(false);
      setTexto('');
      setAccionSeccion(null);
      if (AvatarGlobal) AvatarGlobal.stop();
    } else {
      if (AvatarGlobal && avatarRef.current && avatarRef.current.children.length === 0) {
        AvatarGlobal.mount(avatarRef.current);
      }
      setFijado(true);
      setVisible(true);
    }
  };

  const preguntar = (textoDirecto) => {
    const AvatarGlobal = obtenerAvatar();
    const cfg = { respuestas: true, ...(window.CONFIG_ASISTENTE || {}) };

    const t = (typeof textoDirecto === 'string' ? textoDirecto : q).trim();
    if (!t || pensando) return;

    setQ('');
    setPensando(true);
    setTexto('');
    setAccionSeccion(null);
    if (AvatarGlobal) AvatarGlobal.expr('pensando');

    setTimeout(async () => {
      let r;
      try {
        r = cfg.respuestas
          ? await responderConModelo(t)
          : { area: 'otro', texto: AVISO_ENTRENAMIENTO };
      } catch (error) {
        console.error('No se pudo responder con el modelo del asistente.', error);
        r = { area: 'otro', texto: AVISO_ERROR_MODELO };
      }

      setPensando(false);
      setTexto(r.texto);
      setAccionSeccion(MAPA_SECCION[r.area] || null);
      if (AvatarGlobal) AvatarGlobal.speak(r.texto);

      clearTimeout(limpiar.current);
      limpiar.current = setTimeout(
        () => {
          setTexto('');
          setAccionSeccion(null);
        },
        Math.max(8500, r.texto.length * 95)
      );
    }, 700);
  };

  const dictar = () => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) {
      alert('Tu navegador no soporta dictado por voz (usa Chrome o Edge).');
      return;
    }
    const r = new R();
    r.lang = 'es-MX';
    setEscuchando(true);
    r.onresult = (e) => {
      const transcrito = e.results[0][0].transcript;
      setQ(transcrito);
      setEscuchando(false);
      preguntar(transcrito);
    };
    r.onerror = () => setEscuchando(false);
    r.onend = () => setEscuchando(false);
    r.start();
  };

  const alternarMudo = () => {
    const AvatarGlobal = obtenerAvatar();
    if (!AvatarGlobal) return;
    AvatarGlobal.muted = !AvatarGlobal.muted;
    setMudo(AvatarGlobal.muted);
    if (AvatarGlobal.muted) {
      AvatarGlobal.stop();
    }
  };

  const mostrar = fijado || visible;

  return (
    <>
      <div
        className={`af ${mostrar ? '' : 'oculto'} ${fijado ? 'fijado' : ''}`}
        aria-hidden={!mostrar}
      >
        {/* Avatar 3D libre sobre la página (sin recuadro ni contenedor) */}
        <div className="af-avatar" ref={avatarRef} />

        {/* Globo de respuesta limpio adaptado al diseño de Smilux */}
        {fijado && (pensando || texto) && (
          <div
            role="status"
            className="pointer-events-auto relative rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md px-4 py-3 text-xs sm:text-sm font-medium leading-relaxed text-slate-800 shadow-xl animate-in fade-in-0 slide-in-from-bottom-2 duration-200"
          >
            {pensando ? (
              <div className="flex items-center gap-2 py-0.5 text-slate-500 font-semibold">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-600 animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-600 animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-600 animate-bounce" />
                </span>
                <span className="text-xs">Consultando información…</span>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTexto('');
                    setAccionSeccion(null);
                  }}
                  aria-label="Cerrar respuesta"
                  className="absolute top-2.5 right-2.5 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>

                <p className="pr-4 max-h-32 overflow-y-auto">{texto}</p>

                {accionSeccion && (
                  <a
                    href={accionSeccion.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors pt-1 border-t border-slate-100 group"
                  >
                    <span>{accionSeccion.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Sugerencias rápidas cuando está fijado y sin respuesta activa */}
        {fijado && !pensando && !texto && (
          <div className="pointer-events-auto flex flex-wrap justify-end gap-1.5 animate-in fade-in-0 duration-200">
            {SUGERENCIAS_RAPIDAS.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => preguntar(sug)}
                className="rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-xs transition-all hover:border-sky-500 hover:text-sky-600 cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Barra de entrada flotante adaptada al diseño de Smilux */}
        {fijado && (
          <div className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-1.5 shadow-xl animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && preguntar()}
              placeholder={
                escuchando ? 'Escuchando…' : pensando ? 'Pensando…' : 'Escribe o habla…'
              }
              autoComplete="off"
              aria-label="Pregunta al asistente"
              className="flex-1 min-w-0 bg-transparent px-2.5 py-1.5 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none"
            />

            <button
              type="button"
              onClick={alternarMudo}
              title={mudo ? 'Activar voz' : 'Silenciar voz'}
              aria-label={mudo ? 'Activar voz' : 'Silenciar voz'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {mudo ? (
                <VolumeX className="w-4 h-4 stroke-[2.2]" />
              ) : (
                <Volume2 className="w-4 h-4 stroke-[2.2]" />
              )}
            </button>

            <button
              type="button"
              onClick={dictar}
              title="Hablar por micrófono"
              aria-label="Hablar por micrófono"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                escuchando
                  ? 'bg-red-50 text-red-600 animate-pulse'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Mic className="w-4 h-4 stroke-[2.2]" />
            </button>

            <button
              type="button"
              onClick={() => preguntar()}
              title="Enviar"
              aria-label="Enviar pregunta"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs transition-all hover:bg-sky-700 active:scale-95 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.4]" />
            </button>
          </div>
        )}
      </div>

      {/* Botón Flotante (FAB) adaptado al estilo Smilux */}
      <button
        type="button"
        onClick={alternar}
        aria-pressed={fijado}
        title={fijado ? 'Ocultar asistente' : 'Hablar con asistente'}
        aria-label={fijado ? 'Ocultar asistente' : 'Hablar con asistente'}
        className={`fixed right-5 bottom-5 z-[95] inline-flex items-center gap-2.5 h-12 px-4 rounded-2xl font-bold text-xs sm:text-sm shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer select-none border ${
          fijado
            ? 'bg-sky-600 text-white border-sky-500 shadow-sky-600/25'
            : 'bg-slate-950 text-white border-slate-800 hover:bg-sky-600 hover:border-sky-500'
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <MessageCircle className="w-4 h-4 stroke-[2.4]" />
        <span>{fijado ? 'Ocultar asistente' : 'Asistente'}</span>
      </button>
    </>
  );
}
