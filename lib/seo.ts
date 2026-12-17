import type { Metadata } from 'next';
import { getSiteUrl, isIndexingAllowed } from './utils';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  image = '/images/campus/ecole-globale-campus-architecture.webp',
  type = 'website',
  keywords,
}: PageSeoOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;
  const allowIndex = isIndexingAllowed();

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Ecole Globale International Girls' School",
      type,
      locale: 'en_IN',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}
