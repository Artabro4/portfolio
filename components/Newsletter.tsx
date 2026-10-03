'use client';

import { site } from '@/data/site';
import { useI18n } from '@/lib/i18n';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';

export default function Newsletter() {
  const { t } = useI18n();

  return (
    <section aria-labelledby="newsletter-title" className="mx-auto max-w-[1600px] px-4 py-24 md:px-8 md:py-36">
      <Reveal>
        <SectionLabel index="03" aside="Substack · EN">
          <span id="newsletter-title">{t.newsletter.title}</span>
        </SectionLabel>
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:items-end">
          <h2 className="text-4xl font-bold leading-[0.95] tracking-[-0.03em] md:text-7xl">{t.newsletter.heading}</h2>
          <div className="flex flex-col gap-6">
            <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">{t.newsletter.body}</p>
            <a
              href={site.links.substack}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start border-b-2 border-ink pb-1 text-2xl font-bold transition-colors duration-200 hover:border-accent hover:text-accent md:text-3xl"
            >
              {t.newsletter.cta} ↗
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
