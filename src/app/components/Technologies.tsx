import { useCallback, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { technologies } from '../data/content';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { Technology } from '../data/types';
import { SectionHeader } from './SectionHeader';
import { TechLogo } from './TechLogo';

const techDescriptions: Record<string, { what: string; use: string }> = {
  Python: { what: 'Lenguaje versátil orientado a productividad, datos e inteligencia artificial.', use: 'Lo utilizo para automatizaciones, APIs, modelos de IA y procesamiento de información.' },
  TypeScript: { what: 'JavaScript con tipado estático para crear aplicaciones más seguras y mantenibles.', use: 'Lo utilizo en interfaces, plataformas web y proyectos fullstack de mayor escala.' },
  JavaScript: { what: 'Lenguaje principal de la web para añadir lógica e interactividad.', use: 'Lo utilizo en experiencias dinámicas, integraciones y aplicaciones web.' },
  HTML: { what: 'Lenguaje de marcado que define la estructura y el contenido de una página.', use: 'Lo utilizo para construir interfaces accesibles y correctamente organizadas.' },
  CSS: { what: 'Lenguaje de estilos para controlar presentación, adaptación y animaciones.', use: 'Lo utilizo para crear diseños responsive, transiciones y experiencias visuales.' },
  SQL: { what: 'Lenguaje para consultar y administrar información estructurada.', use: 'Lo utilizo para diseñar consultas, reportes y operaciones sobre bases de datos.' },
  'Next.js': { what: 'Framework de React para aplicaciones web modernas y optimizadas.', use: 'Lo utilizo en plataformas fullstack, autenticación, rutas, APIs y despliegues web.' },
  React: { what: 'Librería para construir interfaces mediante componentes reutilizables.', use: 'Lo utilizo en dashboards, SaaS y aplicaciones con interacción dinámica.' },
  'Tailwind CSS': { what: 'Framework de utilidades CSS para diseñar interfaces con rapidez y consistencia.', use: 'Lo utilizo para sistemas visuales responsive y componentes personalizados.' },
  'Node.js': { what: 'Entorno de ejecución que permite utilizar JavaScript en el servidor.', use: 'Lo utilizo para APIs, servicios backend, automatizaciones e integraciones.' },
  Express: { what: 'Framework minimalista para construir servidores y APIs con Node.js.', use: 'Lo utilizo para endpoints, lógica de negocio y conexión con bases de datos.' },
  Prisma: { what: 'ORM moderno para trabajar con bases de datos desde TypeScript.', use: 'Lo utilizo para definir modelos, migraciones y consultas seguras.' },
  'scikit-learn': { what: 'Librería de Python para aprendizaje automático y análisis predictivo.', use: 'La utilizo para clasificación, entrenamiento de modelos y evaluación de resultados.' },
  Figma: { what: 'Herramienta colaborativa de diseño y prototipado de interfaces.', use: 'La utilizo para planificar pantallas, flujos y sistemas visuales antes del desarrollo.' },
  GitHub: { what: 'Plataforma para alojar código y colaborar mediante Git.', use: 'La utilizo para control de versiones, documentación y publicación de proyectos.' },
  Vercel: { what: 'Plataforma cloud especializada en despliegues web.', use: 'La utilizo para publicar aplicaciones, gestionar dominios y automatizar despliegues.' },
  Neon: { what: 'Plataforma serverless de PostgreSQL administrado en la nube.', use: 'La utilizo para disponer de bases de datos escalables en proyectos web.' },
  PostgreSQL: { what: 'Sistema de base de datos relacional robusto y de código abierto.', use: 'Lo utilizo para datos estructurados, relaciones, reportes y operaciones transaccionales.' },
  Supabase: { what: 'Plataforma backend con PostgreSQL, autenticación, almacenamiento y APIs.', use: 'La utilizo para acelerar el backend de aplicaciones y prototipos funcionales.' },
  n8n: { what: 'Plataforma visual de automatización e integración de procesos.', use: 'La utilizo para conectar servicios, mover datos y reducir tareas repetitivas.' },
  Streamlit: { what: 'Framework de Python para crear aplicaciones de datos e IA rápidamente.', use: 'Lo utilizo para demos, paneles analíticos y prototipos de modelos.' },
  'Google Sheets API': { what: 'Interfaz para leer y modificar hojas de cálculo mediante código.', use: 'La utilizo en automatizaciones, reportes y sincronización de datos.' },
  Postman: { what: 'Herramienta para diseñar, probar y documentar APIs.', use: 'La utilizo para validar endpoints, autenticación y respuestas del backend.' }
};

export function Technologies() {
  const [selectedTech, setSelectedTech] = useState<Technology | null>(null);
  const closeTech = useCallback(() => setSelectedTech(null), []);

  return (
    <section id="technologies" aria-labelledby="technologies-title" className="border-t border-slate-300/60 bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="technologies-title"
          title="Herramientas que uso en cada proyecto"
          description="Agrupadas por uso real. Toca cualquiera para ver qué es y para qué la utilizo."
        />

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          {technologies.map((category) => (
            <div key={category.category}>
              <h3 className="text-lg font-semibold text-ink">{category.category}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 lg:min-h-[48px]">{category.description}</p>

              <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                {category.items.map((tech) => (
                  <li key={tech.name}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedTech(tech)}
                      aria-label={`Ver detalles de ${tech.name}`}
                      className="flex h-full min-h-[104px] w-full flex-col items-center justify-center gap-2.5 rounded-2xl bg-white p-3 text-center ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:ring-azure/50 hover:shadow-[0_12px_30px_-16px_rgba(79,124,255,0.5)]"
                    >
                      <TechLogo name={tech.name} bare />
                      <span className="text-[13px] font-medium leading-tight text-slate-700">{tech.name}</span>
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTech && <TechnologyDialog tech={selectedTech} onClose={closeTech} />}
      </AnimatePresence>
    </section>
  );
}

function TechnologyDialog({ tech, onClose }: { tech: Technology; onClose: () => void }) {
  const detail = techDescriptions[tech.name] ?? {
    what: 'Tecnología utilizada en el desarrollo de productos digitales.',
    use: 'La utilizo según las necesidades técnicas de cada proyecto.'
  };
  useModalBehavior(onClose);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="technology-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: -14, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, rotateX: 10, scale: 0.94, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white p-6 shadow-2xl shadow-ink/30 sm:p-8"
        onClick={(event) => event.stopPropagation()}
        style={{ transformPerspective: 1000 }}
      >
                <button type="button" onClick={onClose} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900" aria-label="Cerrar información" autoFocus>
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-4 pr-12">
          <TechLogo name={tech.name} size="lg" />
          <div>
                        <h3 id="technology-title" className="font-display text-3xl font-semibold text-ink">{tech.name}</h3>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <div className="rounded-2xl bg-paper p-4">
            <h4 className="font-semibold text-ink">¿Qué es?</h4>
            <p className="mt-2 leading-7 text-slate-600">{detail.what}</p>
          </div>
          <div className="rounded-2xl bg-[#eef2ff] p-4">
            <h4 className="font-semibold text-ink">¿Para qué la uso?</h4>
            <p className="mt-2 leading-7 text-slate-700">{detail.use}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
