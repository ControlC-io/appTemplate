import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-on-light dark:text-primary-on-dark hover:bg-primary-hover focus:ring-primary",
  secondary:
    "bg-secondary text-secondary-on-light dark:text-secondary-on-dark hover:bg-secondary-hover focus:ring-secondary",
  outline:
    "border border-border dark:border-border-dark bg-surface dark:bg-surface-dark text-textPrimary dark:text-textPrimary-dark hover:bg-primary-muted dark:hover:bg-primary-muted-dark focus:ring-primary dark:focus:ring-primary-dark",
  ghost:
    "text-primary dark:text-primary-dark hover:underline underline-offset-2 focus:ring-primary dark:focus:ring-primary-dark",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: "min-h-touch px-touch text-base font-semibold",
  lg: "min-h-touch-lg px-touch text-lg font-semibold",
};

export const Button = ({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled}
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background dark:focus:ring-offset-background-dark disabled:opacity-50 disabled:cursor-not-allowed",
      VARIANT_CLASS[variant],
      SIZE_CLASS[size],
      fullWidth && "w-full",
      className,
    )}
    {...props}
  >
    {children}
  </button>
);
