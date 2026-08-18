import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Card = ({ className, children, ...props }: CardProps) => (
  <div
    className={cn(
      "bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl shadow-sm p-6",
      className,
    )}
    {...props}
  >
    {children}
  </div>
);
