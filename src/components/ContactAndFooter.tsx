import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { QUICK_SERVICE_OPTIONS } from '../data/portfolioData';
import { ContactCatIllustration, WhatsAppIcon } from './BrandAssets';

export interface ServiceSelection {
  label: string;
  seq: number;
}

interface ContactSectionProps {
  serviceSelection: ServiceSelection | null;
  onClearSelectedService: () => void;
}

export function ContactSection({
  serviceSelection,
  onClearSelectedService,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [numero, setNumero] = useState('');
  const [servicio, setServicio] = useState(serviceSelection?.label ?? '');
  const [otro, setOtro] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (serviceSelection?.label) {
      setServicio(serviceSelection.label);
      setSubmitted(false);
      setErrorMsg('');
    }
  }, [serviceSelection]);

  const handleQuickServiceSelect = (option: string) => {
    setSubmitted(false);
    setErrorMsg('');
    if (option === 'Otro') {
      setServicio('Otro');
      window.setTimeout(() => {
        document.getElementById('contact-otro')?.focus();
      }, 50);
    } else {
      setServicio(option);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !servicio.trim()) {
      setErrorMsg(
        'Por favor completa tu nombre, correo electrónico y el servicio que deseas.'
      );
      return;
    }
    if (servicio.trim().toLowerCase() === 'otro' && !otro.trim()) {
      setErrorMsg(
        'Por favor describe en el campo "Otro" el proyecto o servicio que necesitas.'
      );
      document.getElementById('contact-otro')?.focus();
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  const handleReset = () => {
    setNombre('');
    setCorreo('');
    setNumero('');
    setServicio('');
    setOtro('');
    setErrorMsg('');
    setSubmitted(false);
    onClearSelectedService();
  };

  const serviceSummaryText =
    servicio.trim().toLowerCase() === 'otro' && otro.trim()
      ? `Otro: ${otro.trim()}`
      : servicio.trim();

  const composedMessage = [
    'Hola Ronald,',
    '',
    `Mi nombre es ${nombre.trim()}.`,
    `Correo: ${correo.trim()}`,
    `Número: ${numero.trim() || 'No indicado'}`,
    `Servicio de interés: ${serviceSummaryText}`,
    otro.trim() && servicio.trim().toLowerCase() !== 'otro'
      ? `Detalle adicional: ${otro.trim()}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:ronaldbermudezbarriga@gmail.com?subject=${encodeURIComponent(
    `Solicitud de servicio: ${serviceSummaryText || 'Diseño Gráfico'}`
  )}&body=${encodeURIComponent(composedMessage)}`;

  const whatsappHref = `https://wa.me/573215032771?text=${encodeURIComponent(
    composedMessage
  )}`;

  return (
    <section
      id="contacto"
      className="bg-[#0A0A0C] text-[#F5F3EE] py-16 sm:py-24 px-5 sm:px-8 border-t border-neutral-800/90"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Studio Contact Card */}
        <div className="lg:col-span-5 bg-[#121215] border border-neutral-800 rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="bg-[#800000] rounded-xl py-7 px-5 flex items-center justify-center">
              <ContactCatIllustration className="w-36 h-36 sm:w-40 sm:h-40" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-neutral-400">
                Contacto directo
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F3EE] leading-tight">
                Hablemos de tu proyecto
              </h2>
              <p className="font-sans text-sm leading-relaxed text-neutral-300">
                Escríbeme con tu idea y te responderé personalmente para definir
                alcance, tiempos y propuesta visual.
              </p>
            </div>
          </div>

          <ul className="space-y-4 pt-6 border-t border-neutral-800 text-sm font-sans">
            <li className="flex items-center gap-3.5 text-neutral-200">
              <MapPin className="w-5 h-5 shrink-0 text-[#E04B4B]" />
              <span>Pereira, Colombia</span>
            </li>

            <li>
              <a
                href="mailto:ronaldbermudezbarriga@gmail.com"
                className="flex items-center gap-3.5 text-neutral-200 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white rounded"
              >
                <Mail className="w-5 h-5 shrink-0 text-[#E04B4B]" />
                <span className="break-all">ronaldbermudezbarriga@gmail.com</span>
              </a>
            </li>

            <li>
              <a
                href="https://wa.me/573215032771"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-neutral-200 hover:text-white transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-white rounded"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#E04B4B]" />
                <span>+57 321 503 2771</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Right Modern Contact Form */}
        <div className="lg:col-span-7 bg-[#121215] border border-neutral-800 rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
          {submitted ? (
            <div className="flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#E04B4B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                      Resumen de tu solicitud
                    </h3>
                    <p className="font-sans text-sm text-neutral-300">
                      Revisa tus datos y abre tu correo o WhatsApp con el mensaje
                      listo para enviar.
                    </p>
                  </div>
                </div>

                <dl className="border-t border-b border-neutral-800 divide-y divide-neutral-800/80 text-sm font-sans">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-neutral-400 shrink-0">Nombre</dt>
                    <dd className="font-medium text-[#F5F3EE] text-right">{nombre}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-neutral-400 shrink-0">Correo</dt>
                    <dd className="font-medium text-[#F5F3EE] text-right break-all">
                      {correo}
                    </dd>
                  </div>
                  {numero.trim() && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-neutral-400 shrink-0">Número</dt>
                      <dd className="font-medium text-[#F5F3EE] text-right tabular-nums">
                        {numero}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-neutral-400 shrink-0">Servicio</dt>
                    <dd className="font-semibold text-[#F5F3EE] text-right">
                      {servicio}
                    </dd>
                  </div>
                  {otro.trim() && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-neutral-400 shrink-0">Otro detalle</dt>
                      <dd className="font-medium text-[#F5F3EE] text-right">{otro}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={mailtoHref}
                    className="flex-1 py-3 px-5 rounded-full bg-[#F5F3EE] text-[#0A0A0C] font-sans font-semibold text-sm text-center hover:bg-white transition-colors"
                  >
                    Abrir en Correo
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-full bg-[#9E1B1B] text-white font-sans font-semibold text-sm text-center hover:bg-[#B91C1C] transition-colors"
                  >
                    Enviar por WhatsApp
                  </a>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="text-xs font-medium text-neutral-300 underline underline-offset-4 hover:text-white cursor-pointer"
                  >
                    Editar datos
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-neutral-400 underline underline-offset-4 hover:text-white cursor-pointer"
                  >
                    Nueva consulta
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex-1 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                    Solicitar cotización o servicio
                  </h3>
                  <p className="font-sans text-sm text-neutral-400">
                    Déjame tu contacto y el servicio que necesitas para responderte
                    personalmente.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-nombre"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Nombre
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Tu nombre completo"
                      required
                      className="w-full rounded-lg bg-[#0A0A0C] border border-neutral-800 px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-correo"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-correo"
                      type="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      placeholder="nombre@ejemplo.com"
                      required
                      className="w-full rounded-lg bg-[#0A0A0C] border border-neutral-800 px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-numero"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Número / WhatsApp
                    </label>
                    <input
                      id="contact-numero"
                      type="tel"
                      value={numero}
                      onChange={(e) => setNumero(e.target.value)}
                      placeholder="300 000 0000"
                      className="w-full rounded-lg bg-[#0A0A0C] border border-neutral-800 px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors tabular-nums"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-servicio"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Servicio o proyecto
                    </label>
                    <input
                      id="contact-servicio"
                      type="text"
                      value={servicio}
                      onChange={(e) => setServicio(e.target.value)}
                      placeholder="Escribe o elige abajo..."
                      required
                      className="w-full rounded-lg bg-[#0A0A0C] border border-neutral-800 px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Quick Service Selectors */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-neutral-400">
                    Selección rápida de servicio
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Opciones rápidas de servicio"
                  >
                    {QUICK_SERVICE_OPTIONS.map((option) => {
                      const isSelected =
                        servicio.toLowerCase() === option.toLowerCase() ||
                        (option !== 'Otro' && servicio.startsWith(`${option} —`));
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleQuickServiceSelect(option)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                            isSelected
                              ? 'bg-[#F5F3EE] text-[#0A0A0C] border-[#F5F3EE]'
                              : 'bg-[#0A0A0C] text-neutral-300 border-neutral-800 hover:border-neutral-500 hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Otro */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-otro"
                    className="block text-xs font-medium text-neutral-300"
                  >
                    Otro / Detalles del proyecto
                  </label>
                  <input
                    id="contact-otro"
                    type="text"
                    value={otro}
                    onChange={(e) => setOtro(e.target.value)}
                    placeholder="Cuéntame brevemente qué pieza, formato o plazo necesitas..."
                    className="w-full rounded-lg bg-[#0A0A0C] border border-neutral-800 px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#F87171]">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full bg-[#F5F3EE] text-[#0A0A0C] font-sans font-semibold text-sm hover:bg-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Enviar solicitud
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A0A0C] text-neutral-400 py-8 px-5 sm:px-8 border-t border-neutral-800/90">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-[#F5F3EE]">
          <span className="font-serif text-base">Ronald Bermúdez</span>
          <span aria-hidden="true" className="text-neutral-600">
            ·
          </span>
          <span className="text-neutral-400">KaT Coffee &amp; Kats</span>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex items-center gap-6 text-neutral-400"
        >
          <a href="#sobre-mi" className="hover:text-white transition-colors">
            Sobre mí
          </a>
          <a href="#servicios" className="hover:text-white transition-colors">
            Servicios
          </a>
          <a href="#educacion" className="hover:text-white transition-colors">
            Habilidades
          </a>
          <a href="#contacto" className="hover:text-white transition-colors">
            Contacto
          </a>
        </nav>

        <p className="text-neutral-500 tabular-nums">
          Pereira, Colombia · Noviembre 2026
        </p>
      </div>
    </footer>
  );
}
