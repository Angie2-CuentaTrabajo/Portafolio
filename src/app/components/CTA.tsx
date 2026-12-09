import { openWhatsApp } from '../utils/whatsapp';

export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-white/[0.07] bg-ink pb-32 pt-24 text-white lg:pb-40 lg:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div>
            <h2 id="cta-title" className="font-display max-w-3xl text-balance text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.02]">
              ¿Tienes una idea o un proceso manual por resolver?
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60">
              Cuéntame qué necesitas resolver y preparo una ruta clara para empezar sin inflar el alcance.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-base font-semibold text-ink transition hover:bg-[#e8eeff]"
            >
              Escribir por WhatsApp
            </button>
            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/[0.06]"
            >
              Enviar un resumen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
