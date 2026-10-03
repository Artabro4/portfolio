'use client';

import { useI18n } from '@/lib/i18n';

export default function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#content"
      className="fixed left-4 top-4 z-[90] -translate-y-24 bg-ink px-4 py-2 font-mono text-sm text-paper focus:translate-y-0"
    >
      {t.skip}
    </a>
  );
}
