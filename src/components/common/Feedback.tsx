import type { ReactNode } from "react";

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-2 text-muted text-sm py-8 justify-center">
      <span className="h-3.5 w-3.5 rounded-full border-2 border-muted border-t-amber animate-spin" />
      {label}
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <p className="font-display text-base text-paper">{title}</p>
      {description && <p className="text-sm text-muted max-w-sm">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function ErrorBanner({ message, correlationId }: { message: string; correlationId?: string | null }) {
  return (
    <div className="console-panel border-signal-urgent/40 bg-signal-urgent/10 px-4 py-3 text-sm text-paper">
      <p className="font-medium text-signal-urgent">Something went wrong</p>
      <p className="text-muted mt-0.5">{message}</p>
      {correlationId && (
        <p className="mt-1.5 font-mono text-xs text-muted">ref: {correlationId}</p>
      )}
    </div>
  );
}
