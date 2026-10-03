'use client';

import { projects } from '@/data/projects';
import { useI18n } from '@/lib/i18n';
import Reveal from '@/components/Reveal';

type Props = { onOpen: (index: number) => void; label: string };

/**
 * Índice tipográfico de proyectos. Complementa al carrusel: lectura rápida para
 * recruiters, navegación por teclado y alternativa vertical en móvil.
 */
export default function ProjectIndex({ onOpen, label }: Props) {
  const { locale } = useI18n();

  return (
    <Reveal className="mt-16 md:mt-24">
      <ol aria-label={label} className="border-t border-ink">
        {projects.map((project, i) => (
          <li key={project.slug} className="border-b border-line">
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-haspopup="dialog"
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 text-left transition-colors duration-200 hover:text-accent md:grid-cols-[4rem_1.2fr_1fr_6rem] md:py-6"
            >
              <span className="font-mono text-[12px] text-muted md:text-[13px]">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-2xl font-bold leading-tight tracking-[-0.02em] md:text-4xl">{project.name}</span>
              <span className="col-start-2 row-start-2 mt-2 font-mono text-[12px] text-muted md:col-start-3 md:row-start-1 md:mt-0 md:text-[13px]">
                {project.stack.slice(0, 4).join(' · ')}
              </span>
              <span className="col-start-3 row-start-1 text-right font-mono text-[12px] text-muted md:col-start-4 md:text-[13px]">
                {project.year}
                {project.status && <span className="block">{project.status[locale]}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
