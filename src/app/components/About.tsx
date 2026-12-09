import { Bot, Braces, FileCog, PanelsTopLeft } from 'lucide-react';

const focusAreas = [
  { icon: PanelsTopLeft, label: 'Apps web y landing pages' },
  { icon: FileCog, label: 'Automatización documental' },
  { icon: Bot, label: 'Asistentes con IA' },
  { icon: Braces, label: 'Herramientas internas' }
];

const workflow = [
  { title: 'Idea', detail: 'Qué problema resolvemos y para quién' },
  { title: 'Estructura', detail: 'Pantallas, datos y reglas del proceso' },
  { title: 'Primera versión', detail: 'Lo esencial funcionando y en manos del equipo' },
  { title: 'Mejoras', detail: 'Ajustes con uso real, sin inflar el alcance' }
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 id="about-title" className="font-display text-balance text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.02] text-ink">
            Resuelvo procesos, no solo entrego pantallas
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Trabajo como desarrollador freelance para negocios, profesionales y equipos que necesitan ordenar información, automatizar
            tareas o lanzar una presencia web sólida. Combino frontend, backend, datos e IA para que la solución funcione de punta a
            punta.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {focusAreas.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 border-t border-slate-300/70 pt-4 text-[15px] font-medium text-ink">
                <Icon className="h-5 w-5 text-azure" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl bg-ink">
            <img
              src="/images/about-workspace.jpg"
              alt="Escritorio con código y diseño de una aplicación web"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover opacity-80"
            />
          </div>

          <div className="relative -mt-24 ml-auto mr-4 max-w-sm rounded-2xl bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,16,32,0.35)] ring-1 ring-slate-200 sm:mr-8">
            <h3 className="font-semibold text-ink">Cómo avanza un proyecto</h3>
            <ol className="mt-4 grid gap-3.5">
              {workflow.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-6">
                    <span className="font-semibold text-ink">{step.title}</span>
                    <span className="text-slate-500">: {step.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
