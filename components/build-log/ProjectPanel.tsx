'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projects, type ProjectLink } from '@/data/projects';
import { useI18n, type Dictionary } from '@/lib/i18n';
import { useMediaQuery } from '@/lib/useMediaQuery';

type Props = {
  index: number | null;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

function linkLabel(link: ProjectLink, t: Dictionary['panel']) {
  return link.kind === 'demo' ? t.demo : link.kind === 'code' ? t.code : t.site;
}

function prettyUrl(href: string) {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function ProjectPanel({ index, onClose, onStep }: Props) {
  const { t, locale } = useI18n();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const isOpen = index !== null;
  const project = isOpen ? projects[index] : null;

  // Foco, bloqueo de scroll y teclado mientras el panel está abierto.
  useEffect(() => {
    if (!isOpen) return;

    returnFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      returnFocus.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const hidden = isMobile ? { y: '100%' } : { x: '100%' };
  const shown = isMobile ? { y: 0 } : { x: 0 };

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-panel-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col overflow-y-auto bg-paper md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(560px,100vw)] md:border-l md:border-ink"
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-line bg-paper px-5 py-4 font-mono text-[12px] uppercase tracking-wide md:px-8 md:text-[13px]">
              <span className="text-muted tabular-nums">
                {String((index ?? 0) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-5">
                <button type="button" onClick={() => onStep(-1)} className="link-underline">
                  {t.panel.prev}
                </button>
                <button type="button" onClick={() => onStep(1)} className="link-underline">
                  {t.panel.next}
                </button>
                <button ref={closeRef} type="button" onClick={onClose} className="text-accent link-underline">
                  {t.panel.close}
                </button>
              </div>
            </div>

            <article key={project.slug} className="flex flex-col gap-8 px-5 pb-10 pt-6 md:px-8 md:pt-8">
              <header>
                <p className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">
                  {project.year}
                  {project.status && ` · ${project.status[locale]}`}
                </p>
                <h3 id="project-panel-title" className="mt-2 text-4xl font-bold leading-[0.95] tracking-[-0.03em] md:text-5xl">
                  {project.name}
                </h3>
              </header>

              <PanelBlock title={t.panel.problem}>{project.problem[locale]}</PanelBlock>
              <PanelBlock title={t.panel.solution}>{project.solution[locale]}</PanelBlock>

              <div>
                <h4 className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">{t.panel.stack}</h4>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] md:text-sm">
                  {project.stack.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-l-2 border-accent pl-4">
                <h4 className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">{t.panel.result}</h4>
                <p className="mt-2 text-xl font-medium leading-snug md:text-2xl">{project.result[locale]}</p>
              </div>

              {project.links.length > 0 && (
                <div>
                  <h4 className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">{t.panel.links}</h4>
                  <ul className="mt-2 flex flex-col">
                    {project.links.map(link => (
                      <li key={link.href} className="border-b border-line">
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-baseline justify-between gap-4 py-3 transition-colors duration-200 hover:text-accent"
                        >
                          <span className="text-lg font-bold">{linkLabel(link, t.panel)} ↗</span>
                          <span className="truncate font-mono text-[12px] text-muted">{prettyUrl(link.href)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PanelBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">{title}</h4>
      <p className="mt-2 text-base leading-relaxed md:text-lg">{children}</p>
    </div>
  );
}
