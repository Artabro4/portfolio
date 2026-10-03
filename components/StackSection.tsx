'use client';

import { stack, type StackGroupKey } from '@/data/site';
import { useI18n } from '@/lib/i18n';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';

const ORDER: StackGroupKey[] = ['frontend', 'backend', 'ai', 'automation', 'hardware'];

export default function StackSection() {
  const { t } = useI18n();

  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-[1600px] px-4 py-24 md:px-8 md:py-36">
      <Reveal>
        <SectionLabel index="02">
          <span id="stack-title">{t.stack.title}</span>
        </SectionLabel>
        <h2 className="mt-8 max-w-[18ch] text-4xl font-bold leading-[0.95] tracking-[-0.03em] md:mt-12 md:text-7xl">
          {t.stack.intro}
        </h2>
      </Reveal>

      <dl className="mt-12 md:mt-20">
        {ORDER.map((key, i) => (
          <Reveal
            key={key}
            delay={i * 0.05}
            className="grid grid-cols-1 gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-8 md:py-8"
          >
            <dt className="font-mono text-[12px] uppercase tracking-wide text-muted md:pt-2 md:text-[13px]">
              {t.stack.groups[key]}
            </dt>
            <dd className="min-w-0 text-2xl font-bold leading-tight tracking-[-0.02em] md:text-[2.75rem] md:leading-[1.05]">
              {stack[key].map((item, j) => (
                <span key={item}>
                  <span className="whitespace-nowrap">{item}</span>
                  {j < stack[key].length - 1 && (
                    <>
                      <span className="sr-only">,</span>
                      <span className="font-normal text-muted" aria-hidden="true">
                        {' / '}
                      </span>
                    </>
                  )}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
