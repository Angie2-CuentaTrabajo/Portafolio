import { useState } from 'react';
import type { ReactNode } from 'react';

type BrowserFrameProps = {
  url?: string;
  image?: string;
  alt: string;
  live?: boolean;
  className?: string;
  imageClassName?: string;
  fallback?: ReactNode;
  loading?: 'lazy' | 'eager';
};

export function hostnameOf(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/** Ventana de navegador con barra de direcciones real: muestra que el proyecto está publicado. */
export function BrowserFrame({ url, image, alt, live, className = '', imageClassName = '', fallback, loading = 'lazy' }: BrowserFrameProps) {
  const [failed, setFailed] = useState(false);
  const host = hostnameOf(url);

  return (
    <div className={`overflow-hidden rounded-xl bg-[#0f1526] shadow-[0_30px_80px_-20px_rgba(2,6,23,0.65)] ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#141b30] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/60">
          {live && <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-live" aria-hidden />}
          <span className="truncate">{host || 'Concepto, sin publicar'}</span>
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] bg-ink-2">
        {image && !failed ? (
          <img
            src={image}
            alt={alt}
            loading={loading}
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover object-top ${imageClassName}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">{fallback}</div>
        )}
      </div>
    </div>
  );
}
