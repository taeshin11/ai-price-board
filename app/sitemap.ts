import type { MetadataRoute } from 'next';
import { getAllModels, getAllProviders } from '@/lib/models';
import { routing } from '@/i18n/routing';

const BASE_URL = 'https://ai-price-board.vercel.app';
const locales = routing.locales;

export default function sitemap(): MetadataRoute.Sitemap {
  const models = getAllModels();
  const providers = getAllProviders();

  const staticRoutes = ['', '/models', '/providers', '/calculator', '/compare', '/about', '/how-to-use', '/privacy', '/terms'];

  const entries: MetadataRoute.Sitemap = [];

  // Static routes × locales
  for (const route of staticRoutes) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1.0 : ['/about', '/how-to-use'].includes(route) ? 0.7 : ['/privacy', '/terms'].includes(route) ? 0.4 : 0.8,
      });
    }
  }

  // Model detail pages × locales
  for (const model of models) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/models/${model.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  // Provider pages × locales
  for (const provider of providers) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/providers/${provider.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
