import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

type HeroVideoProps = {
  src: string;
  /** Opacidad máxima del vídeo: el resto lo pone el tratamiento de color encima. */
  maxOpacity?: number;
  /** Segundos de fundido entre una vuelta y la siguiente. */
  crossfade?: number;
  playbackRate?: number;
};

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function shouldSkipVideo() {
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(connection?.saveData) || connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g';
}

/**
 * Vídeo de fondo en bucle sin corte: dos capas con la misma fuente se alternan y se funden
 * antes de que una termine. Se pausa fuera de pantalla o con la pestaña oculta, y no se
 * reproduce con "reducir movimiento" ni con ahorro de datos.
 */
export function HeroVideo({ src, maxOpacity = 0.6, crossfade = 1.4, playbackRate = 0.9 }: HeroVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoA = useRef<HTMLVideoElement | null>(null);
  const videoB = useRef<HTMLVideoElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(!reduceMotion && !shouldSkipVideo());
  }, [reduceMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const a = videoA.current;
    const b = videoB.current;
    if (!enabled || !container || !a || !b) return;

    let front = a;
    let back = b;
    let frameId = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    let swapping = false;

    [a, b].forEach((video) => {
      video.playbackRate = playbackRate;
      video.style.opacity = '0';
    });

    const shouldRun = () => inView && pageVisible;

    const tick = () => {
      const { currentTime, duration } = front;

      if (Number.isFinite(duration) && duration > crossfade * 2) {
        const fadeIn = Math.min(currentTime / crossfade, 1);
        const remaining = duration - currentTime;

        // Arranca la otra capa antes del final y la funde por encima.
        if (remaining <= crossfade && !swapping) {
          swapping = true;
          back.currentTime = 0;
          back.playbackRate = playbackRate;
          void back.play().catch(() => undefined);
        }

        if (swapping) {
          const progress = Math.min(1 - remaining / crossfade, 1);
          back.style.opacity = String(progress * maxOpacity);
          front.style.opacity = String((1 - progress) * maxOpacity);

          if (remaining <= 0.05 || front.ended) {
            front.pause();
            front.style.opacity = '0';
            [front, back] = [back, front];
            swapping = false;
          }
        } else {
          front.style.opacity = String(fadeIn * maxOpacity);
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!shouldRun()) return;
      void front.play().catch(() => undefined);
      if (swapping) void back.play().catch(() => undefined);
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frameId);
      a.pause();
      b.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (shouldRun()) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (shouldRun()) start();
      else stop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    start();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      stop();
    };
  }, [enabled, crossfade, maxOpacity, playbackRate]);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {enabled &&
        [videoA, videoB].map((ref, index) => (
          <video
            key={index}
            ref={ref}
            src={src}
            muted
            playsInline
            preload={index === 0 ? 'auto' : 'metadata'}
            disablePictureInPicture
            className="absolute inset-0 h-full w-full scale-[1.04] object-cover transition-none"
            style={{ opacity: 0 }}
          />
        ))}
    </div>
  );
}
