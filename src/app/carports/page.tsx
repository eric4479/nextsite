import { breadcrumbJsonLd } from '@/lib/structuredData';

export const metadata = { title: 'Carports | Mission Metal Buildings', description: 'Florida-ready metal carports providing year-round vehicle and equipment protection with customizable sizing.', alternates: { canonical: '/carports' } };

export default function CarportsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', url: '/' },
              { name: 'Carports', url: '/carports' },
            ])
          ),
        }}
      />
      <h1 className="text-3xl font-bold tracking-tight">Carports</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">Engineered metal carports with flexible spans, roof styles, and anchoring solutions for vehicles, boats, and equipment.</p>
    </div>
  );
}
