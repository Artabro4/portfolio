'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useI18n } from '@/lib/i18n';
import { site } from '@/data/site';
import Signature from '@/components/Signature';

const WORDS = ['ANTÓN', 'DOPORTO'];
const EASE = [0.22, 1, 0.36, 1] as const;
// 12 letras: última empieza a 11 × 20 ms = 220 ms y termina a 770 ms (< 800 ms).
const LETTER_DURATION = 0.55;
const STAGGER = 0.02;

function MaskedWord({ word, offset, reduce }: { word: string; offset: number; reduce: boolean | null }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {Array.from(word).map((char, i) => (
        <span key={i} className="inline-block [clip-path:inset(-0.3em_-0.05em_0_-0.05em)]">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: LETTER_DURATION, delay: (offset + i) * STAGGER, ease: EASE }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <section id="top" className="mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-4 pb-8 pt-20 md:px-8 md:pb-10 md:pt-24">
      <div className="grid grid-cols-2 gap-4 font-mono text-[12px] uppercase tracking-wide text-muted md:grid-cols-4 md:text-[13px]">
        <p>({site.nickname})</p>
        <p className="text-right md:text-left">
          {t.hero.study}
          <br />
          {site.university}
        </p>
        <p className="hidden md:block">{t.hero.focus}</p>
        <p className="hidden text-right md:block">
          {site.location}
          <br />
          {site.coords}
        </p>
      </div>

      <div>
        <h1 className="font-sans font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[20vw] md:text-[12.2vw]">
          <span className="sr-only">Antón Doporto</span>
          <span aria-hidden="true" className="flex flex-col md:flex-row md:gap-[0.22em]">
            <MaskedWord word={WORDS[0]} offset={0} reduce={reduce} />
            <span className="inline-block whitespace-nowrap">
              <MaskedWord word={WORDS[1]} offset={WORDS[0].length} reduce={reduce} />
              <motion.span
                className="inline-block text-accent"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                .
              </motion.span>
            </span>
          </span>
        </h1>

        <div className="mt-6 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <motion.p
            className="max-w-[34ch] text-xl font-medium leading-snug md:text-[1.75rem]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          >
            {t.hero.tagline}
          </motion.p>
          <Signature className="h-auto w-40 shrink-0 self-end md:w-60" />
        </div>
      </div>
    </section>
  );
}
