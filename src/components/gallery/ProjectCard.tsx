import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/content";
import { categories } from "@/content/categories";

interface Props { project: Project }

export function ProjectCard({ project }: Props) {
  const cat = categories.find(c => c.slug === project.category);
  return (
    <div className="group relative rounded-lg border border-slate-200/60 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
      <div className="relative aspect-video bg-slate-100 dark:bg-slate-800">
        {project.width && project.height ? (
          <Image src={project.image} alt={project.alt || project.title} width={project.width} height={project.height} className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform" />
        ) : (
          <Image src={project.image} alt={project.alt || project.title} fill className="object-cover group-hover:scale-[1.02] transition-transform" />
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm">
          <Link href={`/gallery/${project.slug}`}>{project.title}</Link>
        </h3>
        {cat && <span className="inline-block text-[11px] uppercase tracking-wide font-medium text-primary-600 dark:text-primary-400">{cat.name}</span>}
        {project.caption && <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3">{project.caption}</p>}
      </div>
    </div>
  );
}
