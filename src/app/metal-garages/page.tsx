import { breadcrumbJsonLd } from '@/lib/structuredData';

export const metadata = { title: 'Metal Garages | Mission Metal Buildings', description: 'Durable metal garages for vehicles, storage, workshops and multi-bay layouts engineered for Florida conditions.', alternates: { canonical: '/metal-garages' } };

export default function MetalGaragesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold tracking-tight">Metal Garages</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">Multi-bay metal garages with custom door configurations, wall heights, insulation options, and color selections. Designed for longevity and hurricane resilience.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([
        { name: 'Home', url: 'https://missionmb.com/' },
        { name: 'Metal Garages', url: 'https://missionmb.com/metal-garages' },
      ])) }} />
    </div>
  );
}
