import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../theme/ThemeProvider";
import { cn } from "./ui";

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: FC<ThemeToggleProps> = ({ className = "" }) => {
  const { t } = useTranslation("common");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex min-h-touch min-w-[3.5rem] items-center rounded-full px-1",
        "bg-primary-muted dark:bg-primary-muted-dark",
        "transition-colors duration-200",
        "focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark focus:ring-offset-2 focus:ring-offset-background dark:focus:ring-offset-background-dark",
        className,
      )}
      aria-label={isDark ? t("theme.toLight") : t("theme.toDark")}
      aria-pressed={isDark}
    >
      <span className="sr-only">{t("theme.toggle")}</span>
      <span
        className={cn(
          "inline-flex h-8 w-8 transform items-center justify-center rounded-full shadow-sm transition-transform duration-200",
          isDark
            ? "translate-x-6 bg-surface-dark text-textPrimary-dark"
            : "translate-x-0 bg-surface text-textPrimary",
        )}
      >
        {isDark ? (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79Z" />
          </svg>
        ) : (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 4.5a1 1 0 0 1-1-1V2.25a1 1 0 1 1 2 0V3.5a1 1 0 0 1-1 1Zm0 17.25a1 1 0 0 1-1 1v0a1 1 0 0 1-1-1V20.5a1 1 0 0 1 2 0Zm9-8.75a1 1 0 0 1-1 1h-1.25a1 1 0 0 1 0-2H20a1 1 0 0 1 1 1Zm-15.75 1a1 1 0 0 1 0-2H6.5a1 1 0 0 1 0 2Zm11.248-6.532a1 1 0 0 1 1.414-1.414l.884.884a1 1 0 0 1-1.414 1.414Zm-9.9 9.9a1 1 0 0 1 1.414-1.414l.884.884a1 1 0 0 1-1.414 1.414Zm0-9.9.884-.884a1 1 0 1 1 1.414 1.414l-.884.884A1 1 0 0 1 6.6 7.468Zm9.9 9.9.884-.884a1 1 0 1 1 1.414 1.414l-.884.884a1 1 0 0 1-1.414-1.414ZM12 7.25A4.75 4.75 0 1 0 16.75 12 4.756 4.756 0 0 0 12 7.25Z" />
          </svg>
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
