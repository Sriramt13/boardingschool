import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { EnquiryModalProvider } from '@/components/admissions/EnquiryModalProvider';
import { BackToTop } from '@/components/ui/BackToTop';
import { JsonLd } from '@/components/seo/JsonLd';
import { getSchoolJsonLd, getWebSiteJsonLd } from '@/lib/schema';
import { getSiteUrl, isIndexingAllowed } from '@/lib/utils';

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-inter',
});

const playfair = localFont({
  src: './fonts/playfair-display-latin.woff2',
  weight: '500 700',
  display: 'swap',
  variable: '--font-playfair',
});

const allowIndex = isIndexingAllowed();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Girls Boarding Schools in Dehradun | Ecole Globale',
    template: '%s',
  },
  description:
    "Explore Ecole Globale, an international girls' boarding school in Dehradun offering CBSE and Cambridge education, residential facilities and holistic development.",
  icons: {
    icon: '/images/brand/ecole-globale-favicon.png',
  },
  robots: allowIndex
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-charcoal">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={[getSchoolJsonLd(), getWebSiteJsonLd()]} />
        <EnquiryModalProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <BackToTop />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
