import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { ContactCatIllustration, WhatsAppIcon } from './BrandAssets';

interface ContactSectionProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [numero, setNumero] = useState('');
  const [servicio, setServicio] = useState(selectedService);
  const [otro, setOtro] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setServicio(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !servicio.trim()) {
      setErrorMsg(
        'Por favor completa tu nombre, correo electrónico y el servicio que deseas.'
      );
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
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

  const mailtoHref = `mailto:ronaldbermudezbarriga@gmail.com?subject=${encodeURIComponent(
    `Solicitud de servicio: ${servicio || 'Diseño Gráfico'}`
  )}&body=${encodeURIComponent(
    `Hola Ronald,\n\nMi nombre es ${nombre}.\nCorreo: ${correo}\nNúmero: ${
      numero || 'No indicado'
    }\nServicio de interés: ${servicio}\nOtro detalle: ${otro || 'Ninguno'}`
  )}`;

  return (
    <section
      id="contacto"
      className="bg-black text-white py-14 sm:py-20 px-5 sm:px-8 border-t border-neutral-900"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-stretch">
        {/* Left Crimson + White Contact Card */}
        <div className="md:col-span-6 flex flex-col bg-white text-black overflow-hidden">
          <div className="bg-[#800000] py-8 sm:py-10 px-6 flex items-center justify-center">
            <ContactCatIllustration />
          </div>

          <div className="flex-1 px-6 sm:px-8 py-8 flex flex-col justify-center">
            <h2 className="font-serif text-4xl sm:text-[42px] text-center text-black mb-7">
              Contacto
            </h2>

            <ul className="space-y-5 max-w-xs mx-auto w-full">
              <li className="flex items-center gap-4">
                <MapPin className="w-7 h-7 shrink-0 text-black" strokeWidth={2} />
                <span className="font-sans font-semibold text-sm sm:text-[15px] text-black">
                  Pereira-Colombia
                </span>
              </li>

              <li>
                <a
                  href="mailto:ronaldbermudezbarriga@gmail.com"
                  className="flex items-center gap-4 group hover:underline focus-visible:outline-2 focus-visible:outline-black rounded"
                >
                  <Mail className="w-7 h-7 shrink-0 text-black" strokeWidth={2} />
                  <span className="font-sans font-semibold text-sm sm:text-[15px] text-black break-all">
                    ronaldbermudezbarriga@gmail.com
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/573215032771"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group hover:underline focus-visible:outline-2 focus-visible:outline-black rounded"
                >
                  <WhatsAppIcon className="w-7 h-7 shrink-0 text-black" />
                  <span className="font-sans font-semibold text-sm sm:text-[15px] text-black tabular-nums">
                    3215032771
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Lined Contact Form Card */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <div className="bg-white text-black flex flex-col h-full">
            {/* Gray Header Strip */}
            <div className="bg-[#8A8A8A] px-5 py-3 text-center">
              <p className="font-serif text-base sm:text-lg leading-snug text-black">
                Dejame tu contacto y el servicio que quieras para yo mismo
                contactarte
              </p>
            </div>

            {submitted ? (
              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center items-center text-center space-y-5">
                <CheckCircle2 className="w-12 h-12 text-[#800000]" />
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-black">
                    ¡Gracias, {nombre}!
                  </h3>
                  <p className="font-sans text-sm text-neutral-700 leading-relaxed max-w-xs mx-auto">
                    Tu solicitud para{' '}
                    <span className="font-semibold text-black">{servicio}</span>{' '}
                    está lista. Puedes enviarla directamente por correo o
                    WhatsApp para recibir respuesta rápida.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs pt-2">
                  <a
                    href={mailtoHref}
                    className="flex-1 bg-black text-white font-serif text-sm py-2.5 px-4 text-center hover:bg-neutral-800 transition-colors"
                  >
                    Enviar por Correo
                  </a>
                  <a
                    href={`https://wa.me/573215032771?text=${encodeURIComponent(
                      `Hola Ronald, soy ${nombre}. Me interesa el servicio de: ${servicio}. Mi correo es ${correo}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#800000] text-white font-serif text-sm py-2.5 px-4 text-center hover:bg-[#660000] transition-colors"
                  >
                    Ir a WhatsApp
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-sans font-medium text-neutral-600 underline underline-offset-4 hover:text-black cursor-pointer pt-2"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex-1 px-5 sm:px-7 py-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Nombre */}
                  <div className="flex items-end gap-2">
                    <label
                      htmlFor="contact-nombre"
                      className="font-serif text-xl sm:text-2xl text-neutral-700 shrink-0 leading-none pb-1"
                    >
                      Nombre:
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-neutral-600 font-sans text-sm sm:text-base text-black pb-1 focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* Correo */}
                  <div className="flex items-end gap-2">
                    <label
                      htmlFor="contact-correo"
                      className="font-serif text-xl sm:text-2xl text-neutral-700 shrink-0 leading-none pb-1"
                    >
                      Correo:
                    </label>
                    <input
                      id="contact-correo"
                      type="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-neutral-600 font-sans text-sm sm:text-base text-black pb-1 focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* Numero */}
                  <div className="flex items-end gap-2">
                    <label
                      htmlFor="contact-numero"
                      className="font-serif text-xl sm:text-2xl text-neutral-700 shrink-0 leading-none pb-1"
                    >
                      Numero:
                    </label>
                    <input
                      id="contact-numero"
                      type="tel"
                      value={numero}
                      onChange={(e) => setNumero(e.target.value)}
                      className="w-full bg-transparent border-b border-neutral-600 font-sans text-sm sm:text-base text-black pb-1 focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* Servicio */}
                  <div className="flex items-end gap-2">
                    <label
                      htmlFor="contact-servicio"
                      className="font-serif text-xl sm:text-2xl text-neutral-700 shrink-0 leading-none pb-1"
                    >
                      Servicio:
                    </label>
                    <input
                      id="contact-servicio"
                      type="text"
                      value={servicio}
                      onChange={(e) => setServicio(e.target.value)}
                      placeholder="Escribe aqui..."
                      required
                      className="w-full bg-transparent border-b border-neutral-600 font-sans text-sm sm:text-base text-black placeholder:text-neutral-500 placeholder:text-xs pb-1 focus:outline-none focus:border-black"
                    />
                  </div>

                  {/* Otro */}
                  <div className="flex items-end gap-2">
                    <label
                      htmlFor="contact-otro"
                      className="font-serif text-xl sm:text-2xl text-neutral-700 shrink-0 leading-none pb-1"
                    >
                      Otro:
                    </label>
                    <input
                      id="contact-otro"
                      type="text"
                      value={otro}
                      onChange={(e) => setOtro(e.target.value)}
                      className="w-full bg-transparent border-b border-neutral-600 font-sans text-sm sm:text-base text-black pb-1 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-sans font-medium text-[#800000]">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-3 flex justify-end">
                  <button
                    type="submit"
                    className="bg-black text-white font-serif text-base px-7 py-2 rounded-full hover:bg-neutral-800 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    Enviar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-white text-black py-4 sm:py-5 px-5 sm:px-8 border-t border-neutral-200">
      <div className="max-w-5xl mx-auto">
        <p className="font-serif text-sm text-center text-black mb-1">
          Desarrollado por:
        </p>
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-0">
          <span className="sm:absolute sm:left-0 font-sans font-medium text-lg sm:text-2xl tracking-wide text-black tabular-nums">
            NOVIEMBRE 2026
          </span>
          <span className="font-sans font-medium text-xl sm:text-2xl text-black">
            Ronald Bermudez
          </span>
        </div>
      </div>
    </footer>
  );
}
