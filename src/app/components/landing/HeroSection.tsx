import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Variants } from 'motion/react';
import { projects } from '../../data/content';
import { openWhatsApp } from '../../utils/whatsapp';
import { BrowserFrame, hostnameOf } from '../BrowserFrame';
import { TechLogo } from '../TechLogo';
import { HeroVideo } from './HeroVideo';

const liveProjects = projects.filter((project) => project.liveUrl);
const liveCountWords = ['Ninguna', 'Una', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho'];
const liveCount = liveCountWords[liveProjects.length] ?? String(liveProjects.length);

const heroVideoUrl =
  import.meta.env.VITE_HERO_VIDEO_URL ??
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260308_114720_3dabeb9e-2c39-4907-b747-bc3544e2d5b7.mp4';

const stackItems = ['Next.js', 'React', 'TypeScript', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'n8n'];

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } }
};

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } }
};

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink text-white">
      <HeroVideo src={heroVideoUrl} />
      {/* Etalonaje: lleva el vídeo a la paleta azul/lavanda del sitio. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,#4f7cff_0%,#a78bfa_100%)] opacity-40 mix-blend-color"
      />
      {/* Legibilidad: más oscuro detrás del texto y en los bordes. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,16,32,0.92)_0%,rgba(11,16,32,0.7)_38%,rgba(11,16,32,0.35)_70%,rgba(11,16,32,0.55)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(11,16,32,0.75)_0%,rgba(11,16,32,0.55)_45%,rgba(11,16,32,0.85)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,16,32,0.75)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-[-10%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.2),rgba(167,139,250,0.06)_45%,transparent_70%)] blur-2xl"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      <div aria-hidden className="hero-noise pointer-events-none absolute inset-0 opacity-[0.07]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-32 sm:px-8 lg:min-h-[100svh] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10 lg:pb-24 lg:pt-28">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl">
          <motion.p variants={rise} className="flex items-center gap-2.5 text-sm text-white/65">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-live opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            Disponible para nuevos proyectos, desde Perú o en remoto
          </motion.p>

          <motion.h1
            variants={rise}
            className="font-display mt-6 text-[clamp(3.6rem,9vw,7.25rem)] font-semibold leading-[0.9] text-white"
          >
            Jhan
            <br />
            Franco
          </motion.h1>

          <motion.p variants={rise} className="mt-7 max-w-[34rem] text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
            Diseño y desarrollo aplicaciones web, automatizaciones y asistentes con IA para negocios, profesionales y sector
            público. {liveCount} ya están publicadas y en uso.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-ink transition hover:bg-[#e8eeff]"
            >
              Escribir por WhatsApp
            </button>
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-full px-7 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/[0.06] hover:ring-white/35"
            >
              Ver proyectos
            </a>
          </motion.div>
        </motion.div>

        <ProjectDeck />
      </div>

      <TechBar />
    </section>
  );
}

/** Mazo de ventanas con las apps publicadas: el elemento central del hero. */
function ProjectDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = liveProjects.length;

  useEffect(() => {
    if (reduceMotion || paused || total < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % total), 4800);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, total]);

  if (!total) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.35, ease }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative"
    >
      <div className="relative mx-auto aspect-[16/11.6] w-full max-w-[720px] lg:-mr-6 xl:-mr-12 [perspective:1600px]">
        {liveProjects.map((project, index) => {
          const position = (index - active + total) % total;
          const visible = position < 3;

          return (
            <motion.button
              key={project.id}
              type="button"
              tabIndex={position === 0 ? -1 : 0}
              aria-hidden={position === 0}
              aria-label={position === 0 ? undefined : `Mostrar ${project.title}`}
              onClick={() => setActive(index)}
              initial={false}
              animate={{
                x: `${position * 6}%`,
                y: `${position * -8.5}%`,
                scale: 1 - position * 0.08,
                rotate: position * 2,
                opacity: visible ? 1 - position * 0.25 : 0
              }}
              transition={{ type: 'spring', stiffness: 160, damping: 24, mass: 0.9 }}
              style={{ zIndex: total - position, transformOrigin: '50% 100%' }}
              className={`absolute bottom-0 left-0 block w-[88%] text-left ${position === 0 ? 'cursor-default' : 'cursor-pointer'} ${
                visible ? '' : 'pointer-events-none'
              }`}
            >
              <BrowserFrame url={project.liveUrl} image={project.image} alt={`Captura de ${project.title}`} live loading="eager" />
            </motion.button>
          );
        })}
      </div>

      <div className="mt-7 flex flex-wrap gap-x-1 gap-y-2 lg:pl-1" role="tablist" aria-label="Apps publicadas">
        {liveProjects.map((project, index) => {
          const isActive = index === active;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'text-white/45 hover:text-white/80'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="deck-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-white/15"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {project.title}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-sm text-white/40 lg:pl-4" aria-live="polite">
        {liveProjects[active].category}, en {hostnameOf(liveProjects[active].liveUrl)}
      </p>
    </motion.div>
  );
}

function TechBar() {
  const carouselItems = [...stackItems, ...stackItems];

  return (
    <div className="relative border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 sm:px-8 md:flex-row md:items-center md:gap-8">
        <p className="flex-shrink-0 text-sm text-white/45">Con lo que trabajo a diario</p>

        <div className="tech-carousel relative min-w-0 flex-1 overflow-hidden [perspective:900px] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="tech-carousel-track flex w-max gap-2 [transform-style:preserve-3d]">
            {carouselItems.map((item, index) => (
              <div
                key={`${item}-${index}`}
                aria-hidden={index >= stackItems.length}
                className="flex items-center gap-2.5 px-3 py-1.5 transition duration-300 hover:[transform:translateZ(18px)_scale(1.05)]"
              >
                <TechLogo name={item} className="shrink-0 [&>span]:h-8 [&>span]:w-8 [&_svg]:h-5 [&_svg]:w-5" />
                <span className="whitespace-nowrap text-sm font-medium text-white/75">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tech-carousel-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(calc(-50% - 4px), 0, 0); }
        }
        .tech-carousel-track {
          animation: tech-carousel-scroll 34s linear infinite;
          will-change: transform;
        }
        .tech-carousel:hover .tech-carousel-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-carousel-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
