import { projects } from '@/content/projects';
import { ProjectGrid } from '@/components/gallery/ProjectGrid';
import { projectsJsonLd } from '@/lib/structuredData';

export const metadata = { title: 'Gallery | Mission Metal Buildings' };

export default function GalleryPage() {
  const jsonLd = projectsJsonLd(projects);
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 space-y-10">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight">Project Gallery</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">Representative sample of completed metal building projects. Swap placeholder graphics with real project photography for production launch.</p>
      </div>
      <ProjectGrid />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
