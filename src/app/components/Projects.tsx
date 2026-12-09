import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, BriefcaseBusiness, ChartNoAxesCombined, Check, FileCog, Globe2, HeartPulse, Landmark, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AnimatePresence, motion, useDragControls, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { projects } from '../data/content';
import { Project } from '../data/types';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { BrowserFrame } from './BrowserFrame';
import { SectionHeader } from './SectionHeader';
import { TechLogo } from './TechLogo';

const projectIcons: Record<string, LucideIcon> = {
  'Portfolio web': Globe2,
  'SaaS interno': BriefcaseBusiness,
  'IA aplicada': Bot,
  Datos: ChartNoAxesCombined,
  Automatización: FileCog,
  'Gestión pública': Landmark,
  'Salud digital': HeartPulse
};

const featuredProjectIds = [8, 3, 6, 7];
const byFeatured = (a: Project, b: Project) => {
  const aPosition = featuredProjectIds.indexOf(a.id);
  const bPosition = featuredProjectIds.indexOf(b.id);
  if (aPosition === -1 && bPosition === -1) return 0;
  if (aPosition === -1) return 1;
  if (bPosition === -1) return -1;
  return aPosition - bPosition;
};

const liveProjects = projects.filter((project) => project.liveUrl).sort(byFeatured);
const conceptProjects = projects.filter((project) => !project.liveUrl);

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-ink pb-32 pt-24 text-white lg:pb-44 lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="projects-title"
          tone="dark"
          title="Proyectos publicados y en uso"
          description="Cada uno parte de un problema concreto. Puedes abrir la aplicación en línea o revisar qué incluye y con qué está construida."
        />

        <div className="grid gap-20 lg:gap-32">
          {liveProjects.map((project, index) => (
            <FeatureRow key={project.id} project={project} reversed={index % 2 === 1} onOpen={() => setSelectedProject(project)} />
          ))}
        </div>

        {conceptProjects.length > 0 && (
          <div className="mt-28 border-t border-white/10 pt-14 lg:mt-36">
            <div className="mb-10 max-w-2xl">
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">Soluciones de referencia</h3>
              <p className="mt-3 leading-7 text-white/55">
                Propuestas que adapto según el proceso de cada cliente. No están publicadas como producto propio.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {conceptProjects.map((project) => (
                <ConceptCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

function FeatureRow({ project, reversed, onOpen }: { project: Project; reversed: boolean; onOpen: () => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion || !isDesktop ? [0, 0] : [36, -36]);

  return (
    <article ref={ref} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <motion.a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{ y: imageY }}
        initial={reduceMotion ? false : { clipPath: 'inset(10% 6% 10% 6% round 20px)', opacity: 0.35, scale: 0.97 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`group block lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
        aria-label={`Abrir ${project.title} en una pestaña nueva`}
      >
        <BrowserFrame
          url={project.liveUrl}
          image={project.image}
          alt={`Captura de ${project.title}`}
          live
          className="transition duration-500 group-hover:-translate-y-1 group-hover:ring-white/20"
          imageClassName="transition duration-700 ease-out group-hover:scale-[1.025]"
        />
      </motion.a>

      <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
        <p className="text-sm text-white/50">{project.category}</p>
        <h3 className="font-display mt-2 text-4xl font-semibold leading-none sm:text-5xl">{project.title}</h3>
        <p className="mt-5 text-lg leading-8 text-white/70">{project.description}</p>

        <ul className="mt-6 grid gap-2.5">
          {project.highlights.slice(0, 4).map((highlight) => (
            <li key={highlight} className="flex gap-3 text-[15px] leading-6 text-white/75">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-azure" aria-hidden />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-2" aria-label="Tecnologías">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] py-1 pl-1 pr-3 text-xs font-medium text-white/70 ring-1 ring-white/10">
              <TechLogo name={tech} size="xs" />
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && <span className="text-xs text-white/45">y {project.technologies.length - 5} más</span>}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-[#e8eeff]"
          >
            Abrir aplicación
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/[0.06]"
          >
            Ver detalles
          </button>
        </div>
      </div>
    </article>
  );
}

function ConceptCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const Icon = projectIcons[project.category] ?? Globe2;

  return (
    <article className="group flex gap-5 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10 transition hover:bg-white/[0.05] sm:p-5">
      <div className="relative hidden h-28 w-40 flex-shrink-0 overflow-hidden rounded-lg bg-ink-2 sm:block">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
        ) : (
          <Icon className="m-auto h-8 w-8 text-white/30" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-sm text-white/45">{project.category}</p>
        <h4 className="mt-1 text-lg font-semibold leading-snug">{project.title}</h4>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/60">{project.description}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-3 w-fit text-sm font-semibold text-azure underline-offset-4 transition hover:text-white hover:underline"
        >
          Ver qué incluye
        </button>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = projectIcons[project.category] ?? Globe2;
  const dragControls = useDragControls();
  useModalBehavior(onClose);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/75 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        drag="y"
        dragListener={false}
        dragControls={dragControls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 110 || info.velocity.y > 600) onClose();
        }}
        className="max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white text-ink shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          onPointerDown={(event) => dragControls.start(event)}
          className="sticky top-0 z-10 flex touch-none items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-5 pb-4 pt-6 backdrop-blur sm:touch-auto sm:px-7 sm:pt-4"
        >
          <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-slate-300 sm:hidden" />
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-ink text-white">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-slate-500">{project.category}</p>
              <h3 id="project-modal-title" className="font-display truncate text-xl font-semibold sm:text-2xl">
                {project.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate-500 ring-1 ring-slate-200 transition hover:bg-slate-100 hover:text-ink"
            aria-label="Cerrar detalle"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-7 p-5 sm:p-7">
          <BrowserFrame
            url={project.liveUrl}
            image={project.image}
            alt={`Captura de ${project.title}`}
            live={Boolean(project.liveUrl)}
            loading="eager"
            fallback={<Icon className="h-10 w-10 text-white/30" />}
          />

          {!project.liveUrl && (
            <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
              Solución de referencia: el alcance se define con cada cliente.
            </p>
          )}

          <p className="text-lg leading-8 text-slate-700">{project.longDescription}</p>

          <div>
            <h4 className="font-semibold">Qué incluye</h4>
            <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-[15px] leading-6 text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-azure" aria-hidden />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Tecnologías</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="inline-flex items-center gap-2 rounded-full bg-slate-50 py-1 pl-1 pr-3 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
                  <TechLogo name={tech} size="xs" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.liveUrl && (
            <div className="border-t border-slate-200 pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-azure"
              >
                Abrir aplicación
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
