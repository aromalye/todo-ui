import type { InputHTMLAttributes, LabelHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

const fieldBase =
  "w-full bg-ink border border-ink-border rounded-md px-3 py-2 text-sm text-paper placeholder:text-muted/70 focus:border-amber transition-colors";

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, className ?? undefined)} {...rest} />;
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldBase, "resize-none", className ?? undefined)} {...rest} />;
}

export function FieldLabel({ className, ...rest }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-xs font-medium uppercase tracking-wide text-muted mb-1.5", className ?? undefined)}
      {...rest}
    />
  );
}
