import { BarChart3, Blocks, Database, Layout, MessageSquare, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { services } from '../data/content';
import { SectionHeader } from './SectionHeader';

const serviceIcons: Record<string, LucideIcon> = { Layout, Database, MessageSquare, Workflow, BarChart3, Blocks };

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="bg-paper py-24 lg:py-32 relative z-10 -mt-8 rounded-t-[2rem] shadow-[0_-24px_48px_-24px_rgba(11,16,32,0.35)] lg:-mt-12 lg:rounded-t-[3rem]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="solutions-title"
          title="Lo que puedo construir para ti"
          description="Cada solución se diseña según el proceso, el equipo y la etapa del proyecto: lo necesario, bien hecho y listo para crecer."
        />

        <ul className="grid border-t border-slate-300/70 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li
                key={service.id}
                className="group border-b border-slate-300/70 py-8 md:px-6 md:[&:nth-child(2n+1)]:pl-0 lg:px-8 lg:[&:nth-child(2n+1)]:pl-8 lg:[&:nth-child(3n+1)]:pl-0 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                {Icon && <Icon className="h-6 w-6 text-azure transition duration-300 group-hover:-translate-y-0.5" aria-hidden />}
                <h3 className="mt-5 text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 max-w-sm leading-7 text-slate-600">{service.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
