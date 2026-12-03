// src/pages/home/components/ContactSection.jsx
import { useState, useEffect } from 'react';
import { motion as Motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Label } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { contactoData, avisosLegalesData, especialidadesDetalladas } from '@/data/clinicData';

export default function ContactSection() {
  const [enviado, setEnviado] = useState(false);
  const [legalActivo, setLegalActivo] = useState(null);

  useEffect(() => {
    const checkLegalHash = () => {
      const cleanHash = window.location.hash.replace('#', '');
      if (avisosLegalesData[cleanHash]) {
        setLegalActivo(avisosLegalesData[cleanHash]);
      }
    };

    checkLegalHash();
    window.addEventListener('hashchange', checkLegalHash);
    return () => window.removeEventListener('hashchange', checkLegalHash);
  }, []);

  const handleCloseLegal = () => {
    setLegalActivo(null);
    if (['#aviso', '#terminos', '#cookies'].includes(window.location.hash)) {
      window.history.pushState(null, '', ' ');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    e.currentTarget.reset();
    setTimeout(() => setEnviado(false), 6000);
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="relative bg-white py-12 sm:py-16 border-t border-slate-200/70 scroll-mt-16"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start"
        >
          {/* Columna Izquierda (5 cols): Titular, Datos de Contacto y Mapa compacto */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 border-l-2 border-sky-600 pl-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                  Contacto y Citas
                </span>
              </div>

              <h2
                id="contact-title"
                className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950 leading-[1.12]"
              >
                Agenda tu cita <span className="text-sky-600">en Oaxaca de Juárez.</span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm font-medium leading-relaxed text-slate-600">
                Escríbenos para programar tu valoración con la Dra. Janet en el horario que mejor
                se adapte a tu rutina.
              </p>
            </div>

            {/* Datos de Contacto con Iconos Directos (Sin Cajas) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-5 border-y border-slate-200/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 stroke-[2.2]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Ubicación
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-950">
                    {contactoData.ubicacion}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 stroke-[2.2]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Teléfono y WhatsApp
                  </span>
                  <a
                    href="tel:+529510000000"
                    className="block text-xs sm:text-sm font-bold text-slate-950 hover:text-sky-600 transition-colors"
                  >
                    {contactoData.telefono}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 stroke-[2.2]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Correo
                  </span>
                  <a
                    href={`mailto:${contactoData.correo}`}
                    className="block text-xs sm:text-sm font-bold text-slate-950 hover:text-sky-600 transition-colors"
                  >
                    {contactoData.correo}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 stroke-[2.2]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Horarios
                  </span>
                  <p className="text-xs font-bold text-slate-950 leading-snug">
                    {contactoData.horarios}
                  </p>
                </div>
              </div>
            </div>

            {/* Mapa Compacto de Altura Fija */}
            <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-xl bg-slate-100">
              <iframe
                title="Ubicación Clínica Dra. Janet en Oaxaca de Juárez, Oaxaca"
                src={contactoData.coordenadasMapa}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[20%]"
              />
            </div>
          </div>

          {/* Columna Derecha (7 cols): Formulario Compacto */}
          <div className="lg:col-span-7 lg:pl-8 xl:pl-12 lg:border-l lg:border-slate-200/80">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
              <div className="pb-3 border-b border-slate-200/80 flex items-baseline justify-between">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                  Formulario de contacto
                </h3>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Solicitud directa
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="nombre">Nombre completo *</Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    placeholder="Tu nombre"
                    required
                    className="bg-white border-slate-200 h-10"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="telefono">Teléfono / WhatsApp *</Label>
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    placeholder="951 000 0000"
                    required
                    className="bg-white border-slate-200 h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="correo">Correo electrónico</Label>
                  <Input
                    id="correo"
                    name="correo"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    className="bg-white border-slate-200 h-10"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="tratamiento">Tratamiento de interés</Label>
                  <select
                    id="tratamiento"
                    name="tratamiento"
                    defaultValue=""
                    className="border-slate-200 bg-white focus-visible:border-sky-600 focus-visible:ring-sky-600/20 flex h-10 w-full rounded-xl border px-3.5 py-1.5 text-sm font-medium text-slate-900 transition-all outline-none focus-visible:ring-3"
                  >
                    <option value="">Valoración general</option>
                    {especialidadesDetalladas.map((esp) => (
                      <option key={esp.slug} value={esp.navTitle}>
                        {esp.navTitle}
                      </option>
                    ))}
                    <option value="Otro procedimiento">Otro procedimiento</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="mensaje">Mensaje o motivo de consulta</Label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  rows={3}
                  placeholder="Cuéntanos brevemente cómo podemos ayudarte..."
                  className="bg-white border-slate-200 min-h-22"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-medium text-slate-500">
                  Tus datos están protegidos conforme a nuestro aviso de privacidad.
                </p>

                <Button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-700 hover:scale-103 active:scale-95 text-white font-bold text-sm rounded-xl shadow-sm transition-all duration-200 h-10 px-6 cursor-pointer group shrink-0"
                >
                  <Send className="w-4 h-4 stroke-[2.3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Enviar solicitud</span>
                </Button>
              </div>

              {enviado && (
                <div
                  role="status"
                  className="flex items-center gap-2 pt-2 border-t border-slate-200 text-xs sm:text-sm font-bold text-sky-700"
                >
                  <Check className="w-4 h-4 text-sky-600 shrink-0 stroke-[2.5]" />
                  <span>
                    Mensaje enviado. Nos pondremos en contacto contigo pronto para confirmar tu
                    cita.
                  </span>
                </div>
              )}
            </form>
          </div>
        </Motion.div>
      </div>

      {/* Modal para Avisos Legales (#aviso, #terminos, #cookies del Footer) */}
      <Dialog open={!!legalActivo} onOpenChange={(open) => !open && handleCloseLegal()}>
        {legalActivo && (
          <DialogContent className="sm:max-w-lg rounded-2xl border border-slate-200 p-6">
            <DialogHeader>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                Información Legal
              </span>
              <DialogTitle className="text-2xl font-black text-slate-950 mt-1">
                {legalActivo.titulo}
              </DialogTitle>
              <DialogDescription className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                {legalActivo.subtitulo}
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 text-sm font-medium text-slate-600 leading-relaxed border-y border-slate-100">
              {legalActivo.texto}
            </div>

            <DialogFooter>
              <Button
                type="button"
                onClick={handleCloseLegal}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl h-10 px-5 cursor-pointer"
              >
                Entendido
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
