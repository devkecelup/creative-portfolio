import type { Metadata } from 'next';
import { Poppins, Source_Code_Pro } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

const SITE_URL = 'https://www.kuroki.my.id';
const SITE_TITLE = 'Creative Portfolio — Muhammad Arif Murdiansyah';
const SITE_DESCRIPTION =
  'Portofolio kreatif dan pengembangan perangkat lunak Muhammad Arif Murdiansyah, mahasiswa Sistem dan Teknologi Informasi Universitas Negeri Jakarta (UNJ), Frontend Developer Next.js & Tailwind CSS bersertifikasi BNSP Asisten Pemrogram Junior, serta kreator visual CapCut & Canva.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Muhammad Arif Murdiansyah',
    'Arif Murdiansyah',
    'kuroki.my.id',
    'Portofolio Muhammad Arif Murdiansyah',
    'Frontend Developer Indonesia',
    'Next.js Developer',
    'Tailwind CSS',
    'Universitas Negeri Jakarta',
    'Sistem dan Teknologi Informasi UNJ',
    'BNSP Asisten Pemrogram Junior',
    'Video Editing CapCut',
    'Graphic Design Canva',
    'Creative Portfolio',
  ],
  authors: [{ name: 'Muhammad Arif Murdiansyah', url: SITE_URL }],
  creator: 'Muhammad Arif Murdiansyah',
  publisher: 'Muhammad Arif Murdiansyah',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_URL,
    siteName: 'Muhammad Arif Murdiansyah',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'J6otzyYkR_UI8SX6hiPw_QdZ5NoaE_mQ-9uimBL0io8',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'id-ID',
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Muhammad Arif Murdiansyah',
      alternateName: 'Arif Murdiansyah',
      url: SITE_URL,
      email: 'mailto:arifmurdiansyah514@gmail.com',
      sameAs: [
        'https://github.com/devkecelup',
        'https://www.linkedin.com/in/muhammad-arif-murdiansyah/',
      ],
      jobTitle: 'Frontend Developer & Creative Content Creator',
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Universitas Negeri Jakarta',
      },
      knowsAbout: [
        'Next.js',
        'Tailwind CSS',
        'Frontend Development',
        'Software Development',
        'Artificial Intelligence',
        'Cyber Security',
        'Video Editing (CapCut)',
        'Graphic Design (Canva)',
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'BNSP Asisten Pemrogram Junior',
        },
      ],
      award: [
        'Juara 1 Content Creator Festival Pelajar Berintegritas (Desember 2024)',
        'Juara Terbaik Kategori Software Development AI Hackathon Technofest 2025',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
