import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/data/blog';
import { getSiteUrl } from '@/lib/utils';

const STATIC_ROUTES = [
  '/',
  '/about',
  '/about/leadership',
  '/about/vision-mission',
  '/academics',
  '/academics/cbse',
  '/academics/cambridge',
  '/academics/results',
  '/boarding-life',
  '/boarding-life/pastoral-care',
  '/boarding-life/safety-wellbeing',
  '/campus',
  '/campus/facilities',
  '/sports',
  '/student-life',
  '/internationalism',
  '/admissions',
  '/admissions/process',
  '/admissions/fee-structure',
  '/admissions/enquiry',
  '/gallery',
  '/achievements',
  '/alumni',
  '/blog',
  '/boarding-schools-in-dehradun',
  '/faq',
  '/contact',
  '/privacy-policy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    changeFrequency: route === '/' || route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route === '/boarding-schools-in-dehradun' ? 0.9 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
