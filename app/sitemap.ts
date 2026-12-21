import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';
import { INSIGHTS_ARTICLES } from '@/lib/data/insights-articles';
import { SERVICES_DATA } from '@/lib/data/services-data';
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const siteUpdated = new Date('2026-12-21');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: siteUpdated, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: siteUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/insights`, lastModified: siteUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/industries`, lastModified: siteUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/how-it-works`, lastModified: siteUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: siteUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: siteUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: siteUpdated, changeFrequency: 'monthly', priority: 0.9 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_DATA.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: siteUpdated,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS_ARTICLES.map((art) => ({
    url: `${baseUrl}/insights/${art.slug}`,
    lastModified: new Date(art.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes];
}
