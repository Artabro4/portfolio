'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import CircularCarousel, { type CircularCarouselItem } from '@/components/CircularCarousel/CircularCarousel';
import { projects } from '@/data/projects';
import { useI18n } from '@/lib/i18n';
import { useMediaQuery } from '@/lib/useMediaQuery';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';
import ProjectIndex from './ProjectIndex';
import ProjectPanel from './ProjectPanel';

// Tiempo para que el carrusel gire hasta la tarjeta antes de abrir el panel.
const OPEN_DELAY_MS = 380;

export default function BuildLog() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [frontIndex, setFrontIndex] = useState(0);
  const openTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const items = useMemo<CircularCarouselItem[]>(
    () =>
      projects.map(p => ({
        src: p.image,
        alt: p.name,
        title: p.name,
        subtitle: p.status ? `${p.year} · ${p.status[locale]}` : p.year
      })),
    [locale]
  );

  const open = useCallback((index: number, delayed = false) => {
    clearTimeout(openTimer.current);
    if (!delayed) {
      setActiveIndex(index);
      return;
    }
    openTimer.current = setTimeout(() => setActiveIndex(index), reduce ? 0 : OPEN_DELAY_MS);
  }, [reduce]);

  useEffect(() => () => clearTimeout(openTimer.current), []);

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback((dir: 1 | -1) => {
    setActiveIndex(i => (i === null ? i : (i + dir + projects.length) % projects.length));
  }, []);

  return (
    <section id="build-log" aria-labelledby="build-log-title" className="mx-auto max-w-[1600px] px-4 py-24 md:px-8 md:py-36">
      <Reveal>
        <SectionLabel index="01" aside={`${String(projects.length).padStart(2, '0')} ${t.build.count}`}>
          <span id="build-log-title">{t.build.title}</span>
        </SectionLabel>
        <div className="mt-8 flex flex-col gap-4 md:mt-12 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[18ch] text-4xl font-bold leading-[0.95] tracking-[-0.03em] md:text-7xl">{t.build.intro}</h2>
          <p className="font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">{t.build.hint}</p>
        </div>
      </Reveal>

      <Reveal className="relative -mx-4 mt-8 h-[280px] md:mx-0 md:mt-12 md:h-[500px]" delay={0.1}>
        <div data-cursor="drag" className="h-full w-full">
          <CircularCarousel
            key={isMobile ? 'mobile' : 'desktop'}
            items={items}
            preset="cylinder"
            intro="none"
            cardWidth={isMobile ? 180 : 340}
            aspectRatio={4 / 3}
            gap={isMobile ? 16 : 28}
            autoplay="drift"
            speed={8}
            depthFade={0.7}
            fadeColor="#ffffff"
            innerShade={0.85}
            cornerRadius={2}
            onChange={setFrontIndex}
            onItemClick={(_, index) => open(index, true)}
          />
        </div>
      </Reveal>

      {/* Pie del carrusel: nombre y año de la tarjeta frontal (el carrusel ya lo anuncia a lectores de pantalla). */}
      <div aria-hidden="true" className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
        <p className="text-xl font-bold tracking-[-0.02em] md:text-2xl">{projects[frontIndex]?.name}</p>
        <p className="shrink-0 font-mono text-[12px] uppercase tracking-wide text-muted md:text-[13px]">
          {items[frontIndex]?.subtitle} <span className="ml-3 tabular-nums">{String(frontIndex + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}</span>
        </p>
      </div>

      <ProjectIndex onOpen={i => open(i)} label={t.build.indexLabel} />

      <ProjectPanel index={activeIndex} onClose={close} onStep={step} />
    </section>
  );
}
