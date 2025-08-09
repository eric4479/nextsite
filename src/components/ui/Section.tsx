import { PropsWithChildren } from "react";
import clsx from "clsx";

interface SectionProps {
  id?: string;
  className?: string;
  padded?: boolean;
  bg?: 'default' | 'subtle' | 'alt';
}

export function Section({ id, children, className, padded = true, bg = 'default' }: PropsWithChildren<SectionProps>) {
  const background =
    bg === 'subtle'
      ? 'bg-slate-50 dark:bg-slate-900/40'
      : bg === 'alt'
      ? 'bg-slate-100 dark:bg-slate-900/60'
      : '';
  return (
    <section id={id} className={clsx(background, padded && 'py-14 sm:py-20', className)}>
      {children}
    </section>
  );
}
