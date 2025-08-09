import { notFound } from 'next/navigation';
import { articles } from '@/content/articles';
import { Metadata } from 'next';
import { articleJsonLd } from '@/lib/structuredData';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) return notFound();
  const jsonLd = articleJsonLd(article);
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
      <p className="text-xs uppercase tracking-wide font-medium text-primary-600 dark:text-primary-400">{article.category}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{article.title}</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl">{article.excerpt}</p>
      <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">{new Date(article.date).toLocaleDateString(undefined, { dateStyle: 'long' })} • {article.readMinutes} min read</div>
      <div className="mt-10 prose dark:prose-invert max-w-none">
        <p>Placeholder article body for <strong>{article.title}</strong>. Replace with real MDX or rich content. This section will cover in-depth details, best practices, and actionable insights relevant to Florida metal building projects.</p>
        <p>Future enhancement: Migrate to MDX for richer formatting, images, callouts, and dynamic components (comparison tables, quotes, etc.).</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
