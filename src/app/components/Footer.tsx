import { Github, Linkedin, Mail } from 'lucide-react';
import logo from '@/assets/logo.png';
import { contactInfo } from '../data/content';
import { openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const footerLinks = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Proyectos', href: '#projects' },
  { name: 'Soluciones', href: '#solutions' },
  { name: 'Tecnologías', href: '#technologies' },
  { name: 'Proceso', href: '#process' },
  { name: 'Contacto', href: '#contact' }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-slate-300 relative z-10 -mt-8 rounded-t-[2rem] shadow-[0_-24px_48px_-24px_rgba(11,16,32,0.35)] lg:-mt-12 lg:rounded-t-[3rem]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-9 w-auto" />
              <p className="font-display text-2xl font-semibold text-white">Jhan Franco</p>
            </div>
            <p className="mt-4 max-w-md leading-7 text-slate-400">
              Desarrollo web, automatización, IA aplicada y herramientas digitales para resolver procesos reales con claridad.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Navegación</h4>
            <div className="mt-4 grid gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm font-semibold text-slate-400 transition hover:translate-x-0.5 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Contacto</h4>
            <div className="mt-4 grid gap-3">
              <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white">
                <Mail className="h-4 w-4 text-blue-300" />
                {contactInfo.email}
              </a>
              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          © {currentYear} Jhan Franco. Desarrollo web, automatización e IA desde Perú.
        </div>
      </div>
    </footer>
  );
}
