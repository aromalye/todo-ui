import { useEffect, useState } from "react";
import { getLastCorrelationId, onCorrelationIdChange } from "../../api/client";

/**
 * A quiet nod to the backend's correlation-ID middleware: every response
 * carries an `X-Request-ID`, and this bar always shows the most recent one
 * -- a small, honest "yes, the frontend and backend are actually talking"
 * signal instead of a fake connection indicator.
 */
export function StatusBar() {
  const [correlationId, setCorrelationId] = useState<string | null>(getLastCorrelationId());

  useEffect(() => onCorrelationIdChange(setCorrelationId), []);

  return (
    <div className="border-t border-ink-border bg-ink-panel px-5 py-2 flex items-center justify-between font-mono text-[11px] text-muted">
      <span>{import.meta.env.VITE_API_URL ?? "http://localhost:8000"}</span>
      <span>{correlationId ? `req: ${correlationId}` : "awaiting first request…"}</span>
    </div>
  );
}
