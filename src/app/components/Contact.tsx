import { useState } from 'react';
import type { ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { contactInfo, projectTypes } from '../data/content';
import { FormData } from '../data/types';
import { getWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true);

    const message = [
      'Hola Jhan, me gustaría conversar sobre un proyecto.',
      '',
      `Nombre: ${data.name}`,
      `Email: ${data.email}`,
      `Tipo de proyecto: ${data.projectType}`,
      `Mensaje: ${data.message}`
    ].join('\n');

    openWhatsApp(message);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    window.setTimeout(() => setIsSuccess(false), 4500);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper pb-32 pt-24 lg:pb-44 lg:pt-32 relative z-10 -mt-8 rounded-t-[2rem] shadow-[0_-24px_48px_-24px_rgba(11,16,32,0.35)] lg:-mt-12 lg:rounded-t-[3rem]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="contact-title"
          title="Cuéntame qué necesitas construir"
          description="Puedes enviar un resumen desde el formulario o escribir directo por WhatsApp si ya tienes una idea clara del proyecto."
        />

        <div className="grid gap-8 lg:grid-cols-[0.78fr_1fr] lg:items-start">
          <motion.aside
            className="rounded-3xl bg-ink p-6 text-white sm:p-8"
          >
            <h3 className="font-display text-3xl font-semibold">Jhan Franco</h3>
            <p className="mt-3 leading-7 text-slate-300">
              Disponible para proyectos freelance de desarrollo web, automatización, dashboards, asistentes inteligentes y herramientas internas.
            </p>

            <div className="mt-8 grid gap-4">
              <ContactLink icon={Mail} label="Email" value={contactInfo.email} href={`mailto:${contactInfo.email}`} />
              <ContactLink icon={WhatsAppIcon} label="WhatsApp" value={contactInfo.whatsapp} href={getWhatsAppUrl()} />
              <ContactLink icon={MapPin} label="Ubicación" value={contactInfo.location} />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 text-white transition hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                LinkedIn
              </a>
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 text-white transition hover:bg-white/10"
              >
                <Github className="h-4 w-4 text-violet-300" />
                GitHub
              </a>
            </div>
          </motion.aside>

          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2 [&>div]:mt-0">
              <Field id="name" label="Nombre" error={errors.name?.message}>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  {...register('name', {
                    required: 'Escribe tu nombre.',
                    minLength: { value: 2, message: 'Usa al menos 2 caracteres.' }
                  })}
                  className={inputClass(Boolean(errors.name))}
                  placeholder="Tu nombre"
                />
              </Field>

              <Field id="email" label="Email" error={errors.email?.message}>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register('email', {
                    required: 'Escribe tu email.',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Escribe un email válido.'
                    }
                  })}
                  className={inputClass(Boolean(errors.email))}
                  placeholder="tu@email.com"
                />
              </Field>
            </div>

            <Field id="projectType" label="Tipo de proyecto" error={errors.projectType?.message}>
              <select
                id="projectType"
                {...register('projectType', { required: 'Selecciona un tipo de proyecto.' })}
                className={inputClass(Boolean(errors.projectType))}
                defaultValue=""
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Mensaje" error={errors.message?.message}>
              <textarea
                id="message"
                rows={6}
                {...register('message', {
                  required: 'Cuéntame brevemente qué necesitas.',
                  minLength: { value: 20, message: 'Usa al menos 20 caracteres.' }
                })}
                className={`${inputClass(Boolean(errors.message))} resize-none`}
                placeholder="Describe el problema, el objetivo o la herramienta que quieres construir."
              />
            </Field>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-semibold text-white transition hover:bg-azure disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Preparando mensaje
                </>
              ) : (
                <>
                  Enviar por WhatsApp
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>

            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                Se abrió WhatsApp con el resumen de tu consulta.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-800">
        {label}
      </label>
      {children}
      {error && <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
    hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-azure focus:ring-azure/15'
  }`;
}

function ContactLink({
  icon: Icon,
  label,
  value,
  href
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const iconStyle =
    label === 'Email'
      ? 'bg-red-500/15 text-red-400'
      : label === 'WhatsApp'
        ? 'bg-emerald-500/15 text-emerald-400'
        : 'bg-sky-500/15 text-sky-400';

  const content = (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.07]">
      <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${iconStyle}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
      {content}
    </a>
  );
}
