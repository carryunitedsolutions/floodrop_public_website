import type {MetadataRoute} from 'next';
import {absoluteUrl} from '@/lib/seo/site';

const routes = [
  '',
  '/parcel',
  '/send-a-parcel',
  '/carry-a-parcel',
  '/services',
  '/how-it-works',
  '/help-support',
  '/faqs',
  '/privacy',
  '/delete-account',
  '/platform-terms',
  '/grievance',
  '/sender-terms',
  '/traveller-terms',
  '/parcel-policies',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route, index) => ({
    url: absoluteUrl(route || '/'),
    changeFrequency: index === 0 ? 'weekly' : 'monthly',
    priority: index === 0 ? 1 : route.startsWith('/parcel') ? 0.8 : 0.7,
  }));
}
