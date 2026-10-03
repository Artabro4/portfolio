import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { I18nProvider } from '@/lib/i18n';
import MotionProvider from '@/components/MotionProvider';
import Cursor from '@/components/Cursor';
import { site } from '@/data/site';
import './globals.css';

const grotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700'],
  variable: '--font-grotesk',
  display: 'swap'
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap'
});

const title = 'Antón Doporto — Full-stack & AI developer';
const description =
  'Antón Doporto (Artabro): Computer Engineering student at Universidade de Vigo building AI tools, business automations and web apps from A Coruña, Galicia.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s — Antón Doporto' },
  description,
  applicationName: 'Antón Doporto',
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    'Antón Doporto',
    'Anton Doporto',
    'Artabro',
    'portfolio',
    'software engineer',
    'full-stack developer',
    'AI engineer',
    'RAG',
    'Next.js',
    'automation',
    'n8n',
    'ESP32',
    'Universidade de Vigo',
    'A Coruña',
    'Galicia'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Antón Doporto',
    title,
    description,
    locale: 'en_US',
    alternateLocale: ['es_ES'],
    firstName: 'Antón',
    lastName: 'Doporto',
    username: 'Artabro4'
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light'
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.nickname,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Computer Engineering student',
  affiliation: { '@type': 'CollegeOrUniversity', name: site.university },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'A Coruña',
    addressRegion: 'Galicia',
    addressCountry: 'ES'
  },
  knowsAbout: ['Full-stack web development', 'Retrieval-augmented generation', 'LLMs', 'Business automation', 'IoT'],
  sameAs: [site.links.github, site.links.linkedin, site.links.substack]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <I18nProvider>
          <MotionProvider>
            {children}
            <Cursor />
          </MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
