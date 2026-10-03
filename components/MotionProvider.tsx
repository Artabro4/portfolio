'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** reducedMotion="user": Motion desactiva transformaciones si el sistema pide menos movimiento. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
