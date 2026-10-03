'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale } from '@/data/projects';
import type { StackGroupKey } from '@/data/site';

const en = {
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    buildLog: 'Build Log',
    stack: 'Stack',
    contact: 'Contact',
    switchTo: 'Cambiar idioma a español'
  },
  hero: {
    tagline: 'Computer Engineering student building AI tools, automations and the web — from Galicia.',
    study: 'Computer Engineering',
    focus: 'Full-stack · Applied AI · Automation · Hardware'
  },
  build: {
    title: 'Build Log',
    intro: 'What I have built, the problem behind it and what changed.',
    hint: 'Drag to rotate · Click to open',
    count: 'projects',
    carouselLabel: 'Projects carousel',
    indexLabel: 'Project index'
  },
  panel: {
    problem: 'Problem',
    solution: 'Solution',
    stack: 'Stack',
    result: 'Result',
    links: 'Links',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    demo: 'Live demo',
    code: 'Source code',
    site: 'Website'
  },
  stack: {
    title: 'Stack',
    intro: 'What I use to ship, by layer.',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend / Data',
      ai: 'AI',
      automation: 'Automation',
      hardware: 'Hardware'
    } satisfies Record<StackGroupKey, string>
  },
  newsletter: {
    title: 'Newsletter',
    heading: 'I write about what I build.',
    body: 'Real web, automation and AI projects for real businesses — what worked, what broke and what it cost. In English, on Substack.',
    cta: 'Read on Substack'
  },
  contact: {
    title: 'Contact',
    heading: 'Let’s build something.',
    body: 'Open to software engineering roles and internships. Email is the fastest way to reach me.'
  },
  footer: {
    built: 'Built with Next.js · Deployed on Vercel',
    top: 'Back to top'
  }
};

export type Dictionary = typeof en;

const es: Dictionary = {
  skip: 'Saltar al contenido',
  nav: {
    label: 'Principal',
    buildLog: 'Build Log',
    stack: 'Stack',
    contact: 'Contacto',
    switchTo: 'Switch language to English'
  },
  hero: {
    tagline: 'Estudiante de Ingeniería Informática creando herramientas de IA, automatizaciones y webs — desde Galicia.',
    study: 'Ingeniería Informática',
    focus: 'Full-stack · IA aplicada · Automatización · Hardware'
  },
  build: {
    title: 'Build Log',
    intro: 'Lo que he construido, el problema detrás y qué cambió.',
    hint: 'Arrastra para girar · Clic para abrir',
    count: 'proyectos',
    carouselLabel: 'Carrusel de proyectos',
    indexLabel: 'Índice de proyectos'
  },
  panel: {
    problem: 'Problema',
    solution: 'Solución',
    stack: 'Stack',
    result: 'Resultado',
    links: 'Enlaces',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente',
    demo: 'Demo',
    code: 'Código',
    site: 'Web'
  },
  stack: {
    title: 'Stack',
    intro: 'Con qué construyo, por capas.',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend / Datos',
      ai: 'IA',
      automation: 'Automatización',
      hardware: 'Hardware'
    }
  },
  newsletter: {
    title: 'Newsletter',
    heading: 'Escribo sobre lo que construyo.',
    body: 'Proyectos reales de webs, automatizaciones e IA para negocios reales: qué funcionó, qué falló y cuánto costó. En inglés, en Substack.',
    cta: 'Leer en Substack'
  },
  contact: {
    title: 'Contacto',
    heading: 'Construyamos algo.',
    body: 'Abierto a puestos de ingeniería de software y prácticas. El email es la forma más rápida de contactarme.'
  },
  footer: {
    built: 'Hecho con Next.js · Desplegado en Vercel',
    top: 'Volver arriba'
  }
};

const dictionaries: Record<Locale, Dictionary> = { en, es };
const STORAGE_KEY = 'locale';

type I18nValue = { locale: Locale; t: Dictionary; toggle: () => void };

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') setLocale(saved);
    } catch {
      /* almacenamiento no disponible: se queda en inglés */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggle = useCallback(() => {
    setLocale(prev => {
      const next: Locale = prev === 'en' ? 'es' : 'en';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignorar */
      }
      return next;
    });
  }, []);

  return (
    <I18nContext.Provider value={{ locale, t: dictionaries[locale], toggle }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
