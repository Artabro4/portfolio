'use client';

import { site } from '@/data/site';
import { useI18n } from '@/lib/i18n';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';

export default function Contact() {
  const { t } = useI18n();

  const socials = [
    { label: 'GitHub', href: site.links.github },
    { label: 'LinkedIn', href: site.links.linkedin },
    { label: 'Substack', href: site.links.substack }
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1600px] px-4 py-24 md:px-8 md:py-36">
      <Reveal>
        <SectionLabel index="04">
          <span id="contact-title">{t.contact.title}</span>
        </SectionLabel>
        <h2 className="mt-8 text-4xl font-bold leading-[0.95] tracking-[-0.03em] md:mt-12 md:text-7xl">{t.contact.heading}</h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed md:text-xl">{t.contact.body}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <a
          href={`mailto:${site.email}`}
          className="mt-12 block break-words text-[7vw] font-bold leading-none tracking-[-0.04em] transition-colors duration-200 hover:text-accent md:mt-16 md:text-[7.8vw]"
        >
          {site.email}
        </a>
      </Reveal>

      <Reveal delay={0.15}>
        <ul className="mt-12 grid border-t border-ink md:mt-16 md:grid-cols-3">
          {socials.map(s => (
            <li key={s.label} className="border-b border-line md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-baseline justify-between gap-4 py-5 text-2xl font-bold transition-colors duration-200 hover:text-accent md:text-3xl"
              >
                {s.label}
                <span className="font-mono text-[13px] font-normal text-muted">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
