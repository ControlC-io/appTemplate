import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

type BadgeTone = "success" | "error" | "warning" | "neutral";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

const TONE_CLASS: Record<BadgeTone, string> = {
  success:
    "bg-status-success-bg text-status-success dark:bg-status-success-bg-dark dark:text-status-success-dark",
  error:
    "bg-status-error-bg text-status-error dark:bg-status-error-bg-dark dark:text-status-error-dark",
  warning:
    "bg-status-warning-bg text-status-warning dark:bg-status-warning-bg-dark dark:text-status-warning-dark",
  neutral:
    "bg-primary-muted text-primary dark:bg-primary-muted-dark dark:text-primary-dark",
};

export const Badge = ({
  tone = "neutral",
  className,
  children,
  ...props
}: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold",
      TONE_CLASS[tone],
      className,
    )}
    {...props}
  >
    {children}
  </span>
);
