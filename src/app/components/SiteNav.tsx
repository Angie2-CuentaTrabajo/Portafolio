import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import logo from '@/assets/logo.png';
import { openWhatsApp } from '../utils/whatsapp';

export const navItems = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Soluciones', href: '#solutions' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Tecnologías', href: '#technologies' },
  { label: 'Proceso', href: '#process' },
  { label: 'Contacto', href: '#contact' }
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navItems.map((item) => item.href.slice(1));

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-azure to-lavender"
      />

      <div
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:mx-4 sm:px-5 xl:mx-auto ${
          menuOpen
            ? 'mx-3 border border-transparent bg-transparent'
            : scrolled
            ? 'mx-3 border border-white/10 bg-ink/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'
            : 'mx-3 border border-transparent bg-transparent'
        }`}
      >
        <a href="#hero" className="flex items-center gap-3" aria-label="Ir al inicio">
          <img src={logo} alt="" className="h-8 w-auto" />
          <span className="font-display hidden text-lg font-semibold text-white sm:inline">Jhan Franco</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openWhatsApp()}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#e8eeff]"
          >
            Escríbeme
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/15 transition hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Menú móvil"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.4rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.4rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.4rem)', transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 -z-10 flex flex-col bg-ink px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.25),transparent_70%)] blur-2xl" />
            <ul className="relative grid gap-1">
              {navItems.map((item, index) => {
                const isActive = active === item.href.slice(1);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ delay: 0.12 + 0.045 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`font-display flex items-center justify-between py-2 text-[2.5rem] font-semibold leading-tight transition-colors ${
                        isActive ? 'text-white' : 'text-white/45 active:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && <span className="h-2 w-2 rounded-full bg-azure" aria-hidden />}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="relative mt-auto grid gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openWhatsApp();
                }}
                className="min-h-14 rounded-full bg-white text-base font-semibold text-ink"
              >
                Escribir por WhatsApp
              </button>
              <p className="text-center text-sm text-white/45">Desde Perú, también en remoto</p>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
