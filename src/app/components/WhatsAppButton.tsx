import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function WhatsAppButton() {
  const [showHint, setShowHint] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Muestra el aviso una sola vez, cuando el visitante ya pasó el hero y lleva un rato navegando.
  useEffect(() => {
    if (isDismissed) return;
    let timer: number | undefined;

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.9 || timer) return;
      timer = window.setTimeout(() => setShowHint(true), 1200);
      window.removeEventListener('scroll', onScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, [isDismissed]);

  useEffect(() => {
    if (!showHint) return;
    const timer = window.setTimeout(() => setShowHint(false), 9000);
    return () => window.clearTimeout(timer);
  }, [showHint]);

  const dismissHint = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setShowHint(false);
    setIsDismissed(true);
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.25 }}
        type="button"
        onClick={() => openWhatsApp()}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-xl shadow-emerald-900/20 transition hover:bg-emerald-600 sm:bottom-6 sm:right-6"
        aria-label="Contactar por WhatsApp"
      >
        <span aria-hidden className="absolute inset-0 rounded-2xl bg-emerald-400 opacity-60 motion-safe:animate-[waPulse_2.8s_ease-out_infinite]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </motion.button>

      <AnimatePresence>
        {showHint && !isDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            className="fixed bottom-24 right-5 z-40 hidden max-w-[280px] sm:block rounded-lg border border-slate-200 bg-white p-4 shadow-2xl sm:right-6"
          >
            <button
              type="button"
              onClick={dismissHint}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Cerrar aviso de WhatsApp"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="pr-7">
              <p className="font-black text-slate-950">¿Tienes una idea?</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Escríbeme por WhatsApp y revisamos el alcance inicial.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
