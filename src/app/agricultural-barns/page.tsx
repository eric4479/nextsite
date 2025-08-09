import { breadcrumbJsonLd } from '@/lib/structuredData';

export const metadata = { title: 'Agricultural Barns | Mission Metal Buildings', description: 'Custom metal barns for livestock, equipment, storage, and agricultural operations across Florida.', alternates: { canonical: '/agricultural-barns' } };

export default function AgriculturalBarnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold tracking-tight">Agricultural Barns</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">Durable agricultural barns engineered for livestock, feed, hay, and equipment with ventilation, lean-tos, and custom access options.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([
        { name: 'Home', url: 'https://missionmb.com/' },
        { name: 'Agricultural Barns', url: 'https://missionmb.com/agricultural-barns' },
      ])) }} />
    </div>
  );
}
