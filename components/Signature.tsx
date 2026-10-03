'use client';

import { motion, useReducedMotion } from 'motion/react';

/**
 * PLACEHOLDER de firma manuscrita.
 * Para usar tu firma real:
 *  1. Firma en papel, escanéala y vectorízala (Illustrator "Calco de imagen" o https://vectorizer.ai).
 *  2. Exporta como SVG con un único <path> de trazo (stroke), sin relleno.
 *  3. Sustituye el atributo `d` de SIGNATURE_PATHS y ajusta VIEWBOX.
 */
const VIEWBOX = '0 0 240 96';
const SIGNATURE_PATHS = [
  'M8 64 C 20 30, 34 12, 42 18 C 50 24, 36 58, 30 72 C 44 46, 58 34, 66 40 C 72 45, 62 60, 70 62 C 80 64, 88 40, 96 42 C 104 44, 96 62, 106 62 C 116 62, 120 44, 130 44 C 140 44, 132 64, 144 62 C 160 58, 170 34, 182 40 C 192 46, 178 66, 192 64 C 206 62, 214 50, 232 46',
  'M36 84 C 90 76, 150 78, 214 72'
];

type Props = { className?: string; label?: string; trigger?: 'mount' | 'inView' };

export default function Signature({ className, label = 'Antón Doporto signature', trigger = 'mount' }: Props) {
  const reduce = useReducedMotion();
  const animateProps =
    trigger === 'mount' ? { animate: { pathLength: 1 } } : { whileInView: { pathLength: 1 }, viewport: { once: true } };

  return (
    <svg viewBox={VIEWBOX} className={className} role="img" aria-label={label} fill="none">
      {SIGNATURE_PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          {...animateProps}
          transition={{ duration: i === 0 ? 0.8 : 0.4, delay: trigger === 'mount' ? 0.5 + i * 0.6 : i * 0.5, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
