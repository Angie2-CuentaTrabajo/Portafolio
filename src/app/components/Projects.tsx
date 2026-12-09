import { useCallback, useState } from 'react';
import type { PointerEvent } from 'react';
import { ArrowUpRight, Bot, HeartPulse, BriefcaseBusiness, ChartNoAxesCombined, ExternalLink, FileCog, Globe2, Landmark, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { projects } from '../data/content';
import { Project } from '../data/types';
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
const orderedProjects = [...projects].sort((a, b) => {
  const aPosition = featuredProjectIds.indexOf(a.id);
  const bPosition = featuredProjectIds.indexOf(b.id);

  if (aPosition === -1 && bPosition === -1) return 0;
  if (aPosition === -1) return 1;
  if (bPosition === -1) return -1;
  return aPosition - bPosition;
});

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="relative overflow-hidden bg-slate-950 py-20 lg:py-24">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(37,99,235,0.12),transparent_34%,rgba(124,58,237,0.10))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[56rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Proyectos realizados"
          title="Aplicaciones reales de desarrollo web, automatización e inteligencia artificial."
          description="Revisa los detalles y tecnologías de cada proyecto. Los marcados como «Publicado» tienen la aplicación funcionando en línea."
          tone="dark"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orderedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const Icon = projectIcons[project.category] ?? Globe2;
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springConfig = { stiffness: 220, damping: 22, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), springConfig);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--mx', `${x * 100}%`);
    event.currentTarget.style.setProperty('--my', `${y * 100}%`);
    if (event.pointerType === 'mouse' && !reduceMotion) {
      px.set(x);
      py.set(y);
    }
  };

  const resetTilt = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="spotlight-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white shadow-lg shadow-black/20 transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-950/40"
      >
        <ProjectVisual project={project} icon={Icon} />

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-black leading-snug text-slate-950">{project.title}</h3>
          <p className="mt-3 flex-1 leading-7 text-slate-600">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">+{project.technologies.length - 3}</span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpen}
              className="relative z-10 inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Ver detalles
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative z-10 inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-600"
              >
                Abrir app
                <ArrowUpRight className="h-4 w-4 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function StatusBadge({ live }: { live: boolean }) {
  return live ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-bold text-white shadow-sm backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-white" />
      Publicado
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-600 shadow-sm backdrop-blur">
      Concepto
    </span>
  );
}

function ProjectImage({ project, className, loading }: { project: Project; className: string; loading?: 'lazy' | 'eager' }) {
  const [failed, setFailed] = useState(false);
  const Icon = projectIcons[project.category] ?? Globe2;

  if (!project.image || failed) {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950`}>
        <Icon className="h-12 w-12 text-white/40" />
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`Vista previa de ${project.title}`}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = projectIcons[project.category] ?? Globe2;
  useModalBehavior(onClose);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.18 } }} transition={{ type: 'spring', stiffness: 280, damping: 28 }} className="max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white"><Icon className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-blue-700">{project.category}</p>
              <h3 id="project-modal-title" className="truncate text-lg font-black text-slate-950 sm:text-2xl">{project.title}</h3>
            </div>
          </div>
          <button type="button" onClick={onClose} className="ml-3 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100" aria-label="Cerrar detalle" autoFocus><X className="h-5 w-5" /></button>
        </div>

        <div className="grid gap-6 p-5 sm:p-6">
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <ProjectImage project={project} className="h-64 w-full object-cover object-top sm:h-80" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge live={Boolean(project.liveUrl)} />
            {!project.liveUrl && <span className="text-sm text-slate-500">Solución de referencia: el alcance se adapta a cada cliente.</span>}
          </div>
          <p className="text-lg leading-8 text-slate-700">{project.longDescription}</p>

          <div>
            <h4 className="text-base font-black text-slate-950">Puntos clave</h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((highlight) => <div key={highlight} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{highlight}</div>)}
            </div>
          </div>

          <div>
            <h4 className="text-base font-black text-slate-950">Tecnologías utilizadas</h4>
            <div className="mt-3 flex flex-wrap gap-3">
              {project.technologies.map((tech) => <div key={tech} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm"><TechLogo name={tech} /><span className="text-sm font-bold text-slate-700">{tech}</span></div>)}
            </div>
          </div>

          {project.liveUrl && (
            <div className="border-t border-slate-200 pt-5">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700">
                Abrir aplicación
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectVisual({ project, icon: Icon }: { project: Project; icon: LucideIcon }) {
  return (
    <div className="relative h-52 overflow-hidden border-b border-slate-200 bg-slate-100">
      <ProjectImage
        project={project}
        loading="lazy"
        className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-white/10 opacity-70 transition duration-500 group-hover:opacity-40" />
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/90 text-white shadow-lg backdrop-blur">
          <Icon className="h-4 w-4" />
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm backdrop-blur">{project.category}</span>
      </div>
      <div className="absolute right-4 top-4">
        <StatusBadge live={Boolean(project.liveUrl)} />
      </div>
    </div>
  );
}
