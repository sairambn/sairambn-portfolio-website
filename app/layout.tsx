import type { Metadata, Viewport } from 'next';
import {
  Bricolage_Grotesque,
  Source_Sans_3,
  IBM_Plex_Mono,
  Corinthia,
} from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const body = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const script = Corinthia({
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
  weight: ['400', '700'],
});

const siteUrl = 'https://bnsairam.vercel.app';

export const metadata: Metadata = {
  title: {
    default: 'Sairam Nagarajan — Software Engineer & Educator',
    template: '%s · Sairam BN',
  },
  description:
    'Sairam Nagarajan: M.E. from College of Engineering Guindy (CEG), Assistant Professor in AI & ML, builder of timetable solvers, exam-result pipelines, and browser tools. Open to software engineering roles.',
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Sairam BN — Software Engineer & Educator',
    description:
      'Software engineer and Assistant Professor building resilient tools colleges and businesses run on.',
    url: siteUrl,
    siteName: 'Sairam BN',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/content.jpg',
        width: 1200,
        height: 617,
        alt: 'Sairam Nagarajan in front of the College of Engineering Guindy clock tower',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sairam BN — Software Engineer & Educator',
    description:
      'Software engineer and Assistant Professor building resilient tools colleges and businesses run on.',
    images: ['/content.jpg'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0f' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sairam Nagarajan',
  alternateName: 'Sairam BN',
  url: siteUrl,
  email: 'bnsairam14@gmail.com',
  jobTitle: 'Software Engineer',
  worksFor: {
    '@type': 'CollegeOrUniversity',
    name: 'Jeppiaar Engineering College, Chennai',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'College of Engineering Guindy, Anna University',
  },
  sameAs: [
    'https://github.com/sairambn',
    'https://www.linkedin.com/in/sairambn/',
    'https://leetcode.com/u/sairambn/',
  ],
  knowsAbout: [
    'Data Structures',
    'Algorithms',
    'Operating Systems',
    'Python',
    'Java',
    'TypeScript',
    'Software Engineering',
  ],
};

/* Inline theme initializer to prevent flash of wrong theme */
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sairam-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-body text-paper antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain-overlay" aria-hidden />
        <a
          href="#intro"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-canvas"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
