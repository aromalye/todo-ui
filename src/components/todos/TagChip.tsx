export function TagChip({ name, onRemove }: { name: string; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded bg-ink-raised border border-ink-border px-1.5 py-0.5 font-mono text-[11px] text-muted">
      #{name}
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label={`Remove tag ${name}`}
          className="text-muted hover:text-signal-urgent leading-none"
        >
          ×
        </button>
      )}
    </span>
  );
}
