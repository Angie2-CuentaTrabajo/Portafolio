import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform
} from 'motion/react';
import type { Variants } from 'motion/react';
import { projects, technologies } from '../../data/content';
import { openWhatsApp } from '../../utils/whatsapp';
import { TechLogo } from '../TechLogo';

const videoUrl =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260308_114720_3dabeb9e-2c39-4907-b747-bc3544e2d5b7.mp4';

const heroWords = [
  { text: 'Jhan', gradient: 'linear-gradient(223deg, #C7D7F2 0%, #9C8CF0 60%, #8B5CF6 100%)' },
  { text: 'Franco', gradient: 'linear-gradient(223deg, #F7F4EE 0%, #B9CFEE 45%, #89B7EA 100%)' }
];

const stats = [
  { value: projects.length, suffix: '', label: 'Proyectos' },
  { value: projects.filter((project) => project.liveUrl).length, suffix: '', label: 'Apps publicadas' },
  { value: technologies.reduce((total, category) => total + category.items.length, 0), suffix: '+', label: 'Tecnologías' }
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } }
};

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

const stackItems = ['Next.js', 'React', 'TypeScript', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'n8n'];
export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${pointerX}% ${pointerY}%, rgba(137,183,234,0.14), transparent 60%)`;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    let frameId = 0;
    let restartTimer: number | undefined;
    const fadeDuration = 0.55;

    const updateOpacity = () => {
      const { currentTime, duration } = video;

      if (Number.isFinite(duration) && duration > 0) {
        const fadeIn = Math.min(currentTime / fadeDuration, 1);
        const fadeOut = Math.min((duration - currentTime) / fadeDuration, 1);
        video.style.opacity = String(Math.max(0, Math.min(fadeIn, fadeOut, 0.58)));
      }

      frameId = requestAnimationFrame(updateOpacity);
    };

    const restartVideo = () => {
      video.style.opacity = '0';
      restartTimer = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play();
      }, 100);
    };

    video.addEventListener('ended', restartVideo);
    void video.play();
    frameId = requestAnimationFrame(updateOpacity);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(restartTimer);
      video.removeEventListener('ended', restartVideo);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] overflow-hidden bg-[#08020f] text-white"
    >
      <video
        ref={videoRef}
        autoPlay={!prefersReducedMotion}
        muted
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0 }}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(124,58,237,0.34),transparent_34%),linear-gradient(180deg,rgba(8,2,15,0.76)_0%,rgba(8,2,15,0.64)_42%,rgba(8,2,15,0.92)_100%)]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: spotlight }}
      />
      <div aria-hidden className="hero-noise pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#08020f]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col pt-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-10 text-center sm:px-6 lg:px-8"
        >
          <motion.p variants={item} className="liquid-glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponible para proyectos freelance
          </motion.p>

          <h1
            aria-label="Jhan Franco"
            className="max-w-6xl text-[clamp(3.4rem,10.5vw,9.5rem)] font-normal leading-[0.95] tracking-[-0.055em]"
            style={{ fontFamily: "'General Sans', 'Geist Sans', sans-serif" }}
          >
            {heroWords.map((word, index) => (
              <span key={word.text} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block bg-clip-text px-[0.04em] text-transparent"
                  style={{ backgroundImage: word.gradient }}
                  initial={{ y: '105%', opacity: 0, filter: 'blur(12px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1, delay: 0.3 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word.text}
                </motion.span>
                {index === 0 && <span className="inline-block w-[0.22em]" />}
              </span>
            ))}
          </h1>

          <motion.p variants={item} className="mt-7 max-w-2xl text-balance text-center text-lg leading-8 text-white/78 sm:text-xl">
            Desarrollo{' '}
            <span className="font-semibold text-white">landing pages, sistemas tipo SaaS, dashboards, automatizaciones</span> y{' '}
            <span className="font-semibold text-white">asistentes con IA</span> para negocios, profesionales y sector público.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-[#08020f] shadow-[0_18px_50px_rgba(255,255,255,0.18)] transition hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-[0_22px_60px_rgba(137,183,234,0.35)]"
            >
              <MessageCircle className="h-5 w-5 transition group-hover:rotate-[-8deg]" />
              Hablemos por WhatsApp
            </button>
            <a
              href="#projects"
              className="group liquid-glass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Ver proyectos
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid w-full max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur-sm">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  <CountUp to={stat.value} />
                  {stat.suffix}
                </dd>
                <dd className="mt-1 text-xs font-medium text-white/55 sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <TechBar />
      </div>
    </section>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (latest) => Math.round(latest));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, { duration: 1.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, to, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function TechBar() {
  const carouselItems = [...stackItems, ...stackItems];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} className="mx-auto mb-10 w-full max-w-5xl px-4">
      <div className="px-5 py-4">
        <p className="mb-3 text-sm font-semibold leading-6 text-white/58">
          Stack principal
        </p>

        <div className="tech-carousel relative overflow-hidden py-2 [perspective:900px] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="tech-carousel-track flex w-max gap-3 [transform-style:preserve-3d]">
            {carouselItems.map((item, index) => (
              <div
                key={`${item}-${index}`}
                aria-hidden={index >= stackItems.length}
                className="group flex min-w-[150px] items-center gap-3 px-3 py-3 drop-shadow-[0_12px_16px_rgba(0,0,0,0.55)] transition duration-300 [transform:rotateX(7deg)_translateZ(0)] hover:drop-shadow-[0_18px_24px_rgba(96,165,250,0.35)] hover:[transform:rotateX(0deg)_translateZ(28px)_scale(1.06)]"
              >
                <TechLogo name={item} className="shrink-0 [&>span]:h-10 [&>span]:w-10 [&_svg]:h-7 [&_svg]:w-7" />
                <span className="whitespace-nowrap text-sm font-bold text-white/90">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tech-carousel-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(calc(-50% - 6px), 0, 0); }
        }
        .tech-carousel-track {
          animation: tech-carousel-scroll 26s linear infinite;
          will-change: transform;
        }
        .tech-carousel:hover .tech-carousel-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-carousel-track { animation: none; }
        }
      `}</style>
    </motion.div>
  );
}
