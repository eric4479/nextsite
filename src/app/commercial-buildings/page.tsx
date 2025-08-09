import { breadcrumbJsonLd } from '@/lib/structuredData';

export const metadata = { title: 'Commercial Buildings | Mission Metal Buildings', description: 'Custom commercial metal buildings for workshops, retail, warehouse, and business applications across Florida.', alternates: { canonical: '/commercial-buildings' } };

export default function CommercialBuildingsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold tracking-tight">Commercial Metal Buildings</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">Engineered commercial structures for retail, warehouse, fabrication, and mixed-use applications. Built to Florida code with customizable spans, openings, and finishes.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([
        { name: 'Home', url: 'https://missionmb.com/' },
        { name: 'Commercial Buildings', url: 'https://missionmb.com/commercial-buildings' },
      ])) }} />
    </div>
  );
}
