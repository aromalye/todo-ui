import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-amber text-ink font-semibold hover:bg-amber/90",
  secondary: "bg-ink-raised text-paper border border-ink-border hover:border-muted",
  ghost: "text-muted hover:text-paper hover:bg-ink-raised",
  danger: "bg-signal-urgent/10 text-signal-urgent border border-signal-urgent/40 hover:bg-signal-urgent/20",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "text-xs px-2.5 py-1.5",
  md: "text-sm px-4 py-2",
};

export function Button({ variant = "secondary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className ?? undefined
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
