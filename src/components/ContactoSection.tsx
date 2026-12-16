import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/cplanningData';
import { useReveal } from '../hooks/useReveal';

interface ContactoSectionProps {
  prefilledRegion?: string;
  prefilledService?: string;
  prefilledReference?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const REGION_OPTIONS = [
  'La Paz',
  'Los Cabos',
  'Todos Santos',
  'Los Barriles',
  'El Sargento & La Ventana',
  'Otra zona en B.C.S.',
];

const SERVICE_OPTIONS = [
  'Construcción Residencial',
  'Obra Comercial / Clínica / Restaurante',
  'Diseño Arquitectónico y 3D',
  'Consultoría y Plan de Inversión',
];

export const ContactoSection: React.FC<ContactoSectionProps> = ({
  prefilledRegion,
  prefilledService,
  prefilledReference,
}) => {
  const reveal = useReveal<HTMLDivElement>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('La Paz');
  const [service, setService] = useState('Construcción Residencial');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledRegion && REGION_OPTIONS.includes(prefilledRegion)) {
      setRegion(prefilledRegion);
    }
  }, [prefilledRegion]);

  useEffect(() => {
    if (prefilledService && SERVICE_OPTIONS.includes(prefilledService)) {
      setService(prefilledService);
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledReference) {
      setMessage(
        `Hola equipo CPlanning, me interesa cotizar un proyecto similar a "${prefilledReference}".`
      );
    }
  }, [prefilledReference]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre completo.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp válido (mínimo 8 dígitos).';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Cuéntanos brevemente sobre tu terreno o proyecto (mínimo 10 caracteres).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hola CPlanning, soy ${name || 'un cliente interesado'}. Zona: ${region}. Servicio: ${service}. ${message}`
  );

  const mailtoHref = `mailto:${COMPANY_INFO.emailProjects}?subject=${encodeURIComponent(
    `Solicitud de Proyecto — ${service} (${region})`
  )}&body=${encodeURIComponent(
    `Nombre: ${name}\nTeléfono: ${phone}\nCorreo: ${email}\nZona: ${region}\nServicio: ${service}\n\nMensaje:\n${message}`
  )}`;

  return (
    <section id="contacto" className="bg-[#EFEFE9] py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`reveal-section ${reveal.isVisible ? 'is-visible' : ''}`}
        >
          {/* Powerful Closing Callout Header */}
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#8C6800] mb-3">
              Contacto Directo · La Paz y Baja California Sur
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111214] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Construye en confianza con CPlanning Construction, expertos en lo que nos apasiona.
            </h2>
            <p className="text-sm sm:text-base text-[#55585F] leading-relaxed mt-4 max-w-2xl">
              Agenda una reunión técnica o solicita un análisis preliminar de costos y viabilidad
              con el equipo liderado por el <strong className="font-semibold text-[#111214]">Ing. Eric Castillo</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Official Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-6 rounded-xl border border-[#111214]/10">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8C6800] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#111214]">
                      Oficina Matriz · La Paz
                    </h3>
                    <p className="text-sm text-[#55585F] leading-relaxed mt-1">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#111214]/10">
                <div className="flex items-start gap-3.5">
                  <MessageSquare className="w-5 h-5 text-[#8C6800] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#111214]">
                      Presupuestos y WhatsApp
                    </h3>
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-mono tabular-nums text-sm font-semibold text-[#111214] hover:text-[#8C6800] mt-1 transition-colors"
                    >
                      {COMPANY_INFO.whatsappPhone}
                    </a>
                    <p className="text-xs text-[#55585F] mt-1">
                      Atención directa para cotizaciones y visitas a terreno.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#111214]/10">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8C6800] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#111214]">
                      Teléfonos de Oficina
                    </h3>
                    <div className="flex flex-col gap-1 mt-1">
                      {COMPANY_INFO.officePhones.map((tel) => (
                        <a
                          key={tel}
                          href={`tel:${tel.replace(/\s+/g, '')}`}
                          className="font-mono tabular-nums text-sm text-[#33363D] hover:text-[#8C6800] transition-colors"
                        >
                          {tel}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#111214]/10">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#8C6800] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#111214]">
                      Correos Corporativos
                    </h3>
                    <div className="mt-1 space-y-1 text-sm">
                      <p className="text-[#55585F]">
                        Proyectos:{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.emailProjects}`}
                          className="font-medium text-[#111214] hover:text-[#8C6800] underline decoration-[#111214]/20 underline-offset-4"
                        >
                          {COMPANY_INFO.emailProjects}
                        </a>
                      </p>
                      <p className="text-[#55585F]">
                        Talento y RH:{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.emailCareers}`}
                          className="font-medium text-[#111214] hover:text-[#8C6800] underline decoration-[#111214]/20 underline-offset-4"
                        >
                          {COMPANY_INFO.emailCareers}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Lead Capture Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-[#111214]/10">
              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-center gap-3 text-[#111214]">
                    <CheckCircle2 className="w-7 h-7 text-[#8C6800] shrink-0" />
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        Solicitud registrada correctamente
                      </h3>
                      <p className="text-sm text-[#55585F]">
                        Gracias, {name}. Preparamos tus datos para atención inmediata en {region}.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F8F8F6] p-5 rounded-lg border border-[#111214]/8 text-sm space-y-2">
                    <p>
                      <span className="font-semibold text-[#111214]">Servicio: </span>
                      <span className="text-[#55585F]">{service}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#111214]">Zona: </span>
                      <span className="text-[#55585F]">{region}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#111214]">Contacto: </span>
                      <span className="text-[#55585F] font-mono tabular-nums">
                        {phone} · {email}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`${COMPANY_INFO.whatsappHref}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#F5B700] text-[#111214] hover:bg-[#D9A100] rounded-md transition-colors whitespace-nowrap"
                    >
                      Enviar ahora por WhatsApp
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#111214] text-white hover:bg-[#23252A] rounded-md transition-colors whitespace-nowrap"
                    >
                      Abrir en correo
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-[#55585F] hover:text-[#111214] transition-colors cursor-pointer"
                    >
                      Editar solicitud
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111214]">
                      Cuéntanos sobre tu proyecto
                    </h3>
                    <p className="text-xs sm:text-sm text-[#55585F] mt-1">
                      Completa los datos para recibir asesoría técnica o presupuesto estimado.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111214] mb-1.5">
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] placeholder:text-[#8A8E96] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#111214] mb-1.5">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. +52 612 000 0000"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] placeholder:text-[#8A8E96] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111214] mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] placeholder:text-[#8A8E96] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-region" className="block text-xs font-semibold text-[#111214] mb-1.5">
                        Zona en Baja California Sur
                      </label>
                      <select
                        id="contact-region"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                      >
                        {REGION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Servicio requerido
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111214] mb-1.5">
                      Detalles del proyecto o terreno
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe dimensiones aproximadas, ubicación, etapa actual (terreno, anteproyecto o construcción) y fecha estimada de inicio..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#111214]/15 rounded-md text-[#111214] placeholder:text-[#8A8E96] focus:outline-none focus:border-[#111214] focus:ring-1 focus:ring-[#111214]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#55585F]">
                      Respuesta directa de nuestro equipo de ingeniería y presupuestos.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#111214] text-white hover:bg-[#F5B700] hover:text-[#111214] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B700]"
                    >
                      Enviar Solicitud
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
