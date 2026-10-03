'use client';

import { useI18n } from '@/lib/i18n';

export default function Nav() {
  const { t, locale, toggle } = useI18n();

  const links = [
    { href: '#build-log', label: t.nav.buildLog },
    { href: '#stack', label: t.nav.stack },
    { href: '#contact', label: t.nav.contact }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 font-mono text-[12px] md:px-8 md:text-[13px]">
        <a href="#top" aria-label="Antón Doporto" className="font-medium uppercase tracking-wide link-underline">
          <span className="md:hidden">AD</span>
          <span className="hidden md:inline">A. Doporto</span>
        </a>

        <nav aria-label={t.nav.label} className="flex items-center gap-3 md:gap-8">
          <ul className="flex items-center gap-3 md:gap-8">
            {links.map(link => (
              <li key={link.href}>
                <a href={link.href} className="link-underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.switchTo}
            className="flex items-center gap-1 border-l border-line pl-3 md:pl-8"
          >
            <span className={locale === 'en' ? 'text-ink' : 'text-muted'}>EN</span>
            <span className="text-muted" aria-hidden="true">
              /
            </span>
            <span className={locale === 'es' ? 'text-ink' : 'text-muted'}>ES</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
