import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn";
import { Label } from "./Label";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, error, className, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <Label htmlFor={id}>
          {label}
        </Label>
      )}
      <input
        id={id}
        ref={ref}
        aria-invalid={error ? true : undefined}
        className={cn(
          "w-full min-h-touch px-touch py-touch-y rounded-lg text-base",
          "bg-surface dark:bg-surface-dark",
          "text-textPrimary dark:text-textPrimary-dark",
          "placeholder:text-textSecondary/70 dark:placeholder:text-textSecondary-dark/70",
          "border border-border dark:border-border-dark",
          "focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark focus:border-primary dark:focus:border-primary-dark",
          "transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-status-error dark:border-status-error-dark",
          className,
        )}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-status-error dark:text-status-error-dark">{error}</p>
      )}
    </div>
  ),
);

Input.displayName = "Input";
