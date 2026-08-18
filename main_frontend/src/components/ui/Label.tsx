import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export const Label = ({ className, children, ...props }: LabelProps) => (
  <label
    className={cn(
      "block text-sm font-semibold text-textPrimary dark:text-textPrimary-dark mb-1.5",
      className,
    )}
    {...props}
  >
    {children}
  </label>
);
