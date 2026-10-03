'use client';

import { useI18n } from '@/lib/i18n';
import Signature from '@/components/Signature';

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-[1600px] px-4 pb-8 md:px-8">
      <div className="flex flex-col gap-10 border-t border-ink pt-8 md:flex-row md:items-end md:justify-between">
        <Signature className="h-auto w-48 md:w-72" trigger="inView" />
        <div className="flex flex-col gap-1 font-mono text-[12px] uppercase tracking-wide text-muted md:items-end md:text-right md:text-[13px]">
          <p>© {year} Antón Doporto — Artabro</p>
          <p>{t.footer.built}</p>
          <a href="#top" className="mt-3 self-start text-ink link-underline md:self-end">
            {t.footer.top} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
