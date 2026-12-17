import { SCHOOL_INFO } from '@/data/school';
import { getSiteUrl } from './utils';

export function getSchoolJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: SCHOOL_INFO.name,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/ecole-globale-logo.png`,
    image: `${siteUrl}/images/campus/ecole-globale-campus-architecture.webp`,
    description:
      "Fully residential international girls' boarding school in Dehradun, Uttarakhand offering CBSE and Cambridge International education from Grades IV to XII on a 40-acre campus.",
    foundingDate: '2012',
    telephone: SCHOOL_INFO.contact.phone,
    email: SCHOOL_INFO.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SCHOOL_INFO.address.street,
      addressLocality: SCHOOL_INFO.address.city,
      addressRegion: SCHOOL_INFO.address.state,
      postalCode: SCHOOL_INFO.address.postalCode,
      addressCountry: 'IN',
    },
    sameAs: [
      SCHOOL_INFO.officialUrls.website,
      SCHOOL_INFO.social.facebook,
      SCHOOL_INFO.social.instagram,
      SCHOOL_INFO.social.x,
    ],
  };
}

export function getWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SCHOOL_INFO.name,
    url: siteUrl,
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getArticleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  image: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: `${siteUrl}${article.image}`,
    mainEntityOfPage: `${siteUrl}/blog/${article.slug}`,
    author: {
      '@type': 'Organization',
      name: SCHOOL_INFO.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SCHOOL_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/brand/ecole-globale-logo.png`,
      },
    },
  };
}
