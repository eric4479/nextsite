import { MetadataRoute } from 'next';
import { articles } from '@/content/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://missionmb.com';
  const baseRoutes = ['', '/products', '/gallery', '/faq', '/about', '/blog', '/privacy-policy', '/terms-of-service', '/accessibility', '/commercial-buildings', '/metal-garages', '/agricultural-barns', '/carports'];
  const articleRoutes = articles.map(a => `/blog/${a.slug}`);
  const routes = [...baseRoutes, ...articleRoutes];
  const now = new Date().toISOString();
  return routes.map(p => ({ url: base + p, lastModified: now, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 }));
}
