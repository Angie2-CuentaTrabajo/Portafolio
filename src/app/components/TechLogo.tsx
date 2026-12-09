import css from '@/assets/tech/css.svg';
import express from '@/assets/tech/express.svg';
import fastapi from '@/assets/tech/fastapi.svg';
import figma from '@/assets/tech/figma.svg';
import github from '@/assets/tech/github.svg';
import html from '@/assets/tech/html.svg';
import javascript from '@/assets/tech/javascript.svg';
import n8n from '@/assets/tech/n8n.svg';
import neon from '@/assets/tech/neon.svg';
import nextjs from '@/assets/tech/nextjs.svg';
import nodejs from '@/assets/tech/nodejs.svg';
import openai from '@/assets/tech/openai.svg';
import postgresql from '@/assets/tech/postgresql.svg';
import postman from '@/assets/tech/postman.svg';
import prisma from '@/assets/tech/prisma.svg';
import python from '@/assets/tech/python.svg';
import react from '@/assets/tech/react.svg';
import scikitlearn from '@/assets/tech/scikitlearn.svg';
import sheets from '@/assets/tech/sheets.svg';
import sql from '@/assets/tech/sql.svg';
import streamlit from '@/assets/tech/streamlit.svg';
import supabase from '@/assets/tech/supabase.svg';
import tailwind from '@/assets/tech/tailwind.svg';
import typescript from '@/assets/tech/typescript.svg';
import vercel from '@/assets/tech/vercel.svg';

/**
 * Logos oficiales: versiones a color de Devicon (MIT), Neon y Google Sheets de Simple Icons (CC0)
 * y OpenAI de Lobe Icons (MIT). SQL no tiene marca, por eso usa un icono genérico de base de datos.
 */
const logos: Record<string, string> = {
  Python: python,
  TypeScript: typescript,
  JavaScript: javascript,
  HTML: html,
  CSS: css,
  SQL: sql,
  'Next.js': nextjs,
  React: react,
  'Tailwind CSS': tailwind,
  'Node.js': nodejs,
  Express: express,
  Prisma: prisma,
  'scikit-learn': scikitlearn,
  Figma: figma,
  GitHub: github,
  Vercel: vercel,
  Neon: neon,
  PostgreSQL: postgresql,
  Supabase: supabase,
  n8n,
  Streamlit: streamlit,
  'Google Sheets API': sheets,
  Postman: postman,
  FastAPI: fastapi,
  'OpenAI API': openai
};

const sizes = {
  xs: { tile: 'h-6 w-6 rounded-full', img: 'h-3.5 w-3.5' },
  sm: { tile: 'h-8 w-8 rounded-lg', img: 'h-[18px] w-[18px]' },
  md: { tile: 'h-12 w-12 rounded-xl', img: 'h-7 w-7' },
  lg: { tile: 'h-14 w-14 rounded-2xl', img: 'h-8 w-8' }
} as const;

type TechLogoProps = {
  name: string;
  size?: keyof typeof sizes;
  /** Sin fondo ni borde, para cuando el contenedor ya es una tarjeta. */
  bare?: boolean;
  className?: string;
};

export function TechLogo({ name, size = 'md', bare = false, className = '' }: TechLogoProps) {
  const src = logos[name];
  const { tile, img } = sizes[size];

  return (
    <span
      role="img"
      aria-label={name}
      className={`flex flex-shrink-0 items-center justify-center ${bare ? '' : 'bg-white ring-1 ring-slate-200/80'} ${tile} ${className}`}
    >
      {src ? (
        <img src={src} alt="" aria-hidden className={`${img} object-contain`} loading="lazy" decoding="async" draggable={false} />
      ) : (
        <span aria-hidden className="text-[10px] font-semibold text-slate-600">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </span>
  );
}
