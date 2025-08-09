import clsx from "clsx";
import { PropsWithChildren } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  centered?: boolean;
  sub?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, centered, sub, className, children }: PropsWithChildren<SectionHeadingProps>) {
  return (
    <div className={clsx(centered && 'text-center', 'max-w-3xl', className)}>
      {eyebrow && <p className="mb-2 text-sm font-semibold tracking-wide text-primary-600 uppercase">{eyebrow}</p>}
      <h2 className={clsx('text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100')}>{children}</h2>
      {sub && <p className="mt-4 text-base text-slate-600 dark:text-slate-300">{sub}</p>}
    </div>
  );
}
