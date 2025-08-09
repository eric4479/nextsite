import { PropsWithChildren, ElementType } from "react";
import clsx from "clsx";

interface ContainerProps<T extends ElementType = 'div'> {
  className?: string;
  as?: T;
}

export function Container<T extends ElementType = 'div'>({ children, className, as }: PropsWithChildren<ContainerProps<T>>) {
  const Tag = (as || 'div') as ElementType;
  return (
    <Tag className={clsx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </Tag>
  );
}
