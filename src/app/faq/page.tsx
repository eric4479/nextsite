import { faqs } from "@/content/faqs";
import { faqJsonLd } from "@/lib/structuredData";

export const metadata = { title: 'FAQ | Mission Metal Buildings', description: 'Common questions about pricing, installation, engineering, permitting, wind ratings, customization and timelines.' };

export default function FAQPage() {
  const jsonLd = faqJsonLd(faqs.map(f => ({ question: f.question, answer: f.answer })));
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">Find detailed answers about our buildings, process, engineering, timelines and support.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mt-10 space-y-6">
        {faqs.map(f => (
          <details key={f.id} className="group border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
            <summary className="cursor-pointer flex items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-slate-800 dark:text-slate-100">
              <span>{f.question}</span>
              <svg className="h-5 w-5 transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8l4 4 4-4" /></svg>
            </summary>
            <div className="px-5 pb-5 pt-0 text-sm text-slate-600 dark:text-slate-300">{f.answer}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
