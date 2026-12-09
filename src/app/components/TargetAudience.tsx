import { Building2, ClipboardCheck, Landmark, Rocket, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { targetAudiences } from '../data/content';

const audienceIcons: Record<string, LucideIcon> = { Rocket, Building2, UserRound, Landmark, ClipboardCheck };

export function TargetAudience() {
  return (
    <section aria-labelledby="audience-title" className="bg-paper pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl bg-white p-7 ring-1 ring-slate-200 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:gap-14">
            <div>
              <h2 id="audience-title" className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Con quién trabajo
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                El punto de partida puede ser una idea, una operación manual, una web desactualizada o un proceso que necesita orden.
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
              {targetAudiences.map((audience) => {
                const Icon = audienceIcons[audience.icon];
                return (
                  <li key={audience.id} className="flex gap-4">
                    {Icon && (
                      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-paper text-azure">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    )}
                    <div>
                      <h3 className="font-semibold text-ink">{audience.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-600">{audience.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
