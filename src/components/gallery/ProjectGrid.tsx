import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { categories } from "@/content/categories";

interface Props { category?: string }

export function ProjectGrid({ category }: Props) {
  const list = category ? projects.filter(p => p.category === category) : projects;
  const activeCat = category && categories.find(c => c.slug === category);

  return (
    <div className="space-y-6">
      {activeCat && (
        <div className="rounded-md bg-primary-50 dark:bg-primary-950/40 border border-primary-100 dark:border-primary-800 p-4 text-sm text-primary-800 dark:text-primary-200">
          Showing projects in <strong>{activeCat.name}</strong>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}
