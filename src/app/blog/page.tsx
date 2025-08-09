import { articles } from '@/content/articles';

export const metadata = { title: 'Articles | Mission Metal Buildings' };

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 space-y-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Steel Building Insights & Tips</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">Expert advice, industry insights, and practical tips for Florida steel building projects.</p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map(a => (
          <article key={a.slug} className="flex flex-col rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wide text-primary-600 dark:text-primary-400 font-semibold">{a.category}</div>
            <h2 className="mt-2 font-semibold text-slate-900 dark:text-slate-100 text-base">{a.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-4">{a.excerpt}</p>
            <div className="mt-auto pt-4 text-[11px] text-slate-500 dark:text-slate-400">{new Date(a.date).toLocaleDateString(undefined, { dateStyle: 'medium' })} • {a.readMinutes} min read</div>
          </article>
        ))}
      </div>
    </div>
  );
}
