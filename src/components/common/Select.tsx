import type { SelectHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "bg-ink border border-ink-border rounded-md px-3 py-2 text-sm text-paper focus:border-amber transition-colors",
        className ?? undefined
      )}
      {...rest}
    >
      {children}
    </select>
  );
}
