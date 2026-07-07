import { useState, type FormEvent } from "react";
import { useTags } from "../../hooks/useTags";
import { Modal } from "../common/Modal";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Spinner } from "../common/Feedback";
import { useToast } from "../common/Toast";

export function TagManagerModal({ onClose }: { onClose: () => void }) {
  const { tags, isLoading, createTag, removeTag } = useTags();
  const [newTag, setNewTag] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { notify } = useToast();

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!newTag.trim()) return;
    try {
      await createTag(newTag.trim());
      setNewTag("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't create that tag.");
    }
  };

  const handleRemove = async (id: number, name: string) => {
    try {
      await removeTag(id);
      notify(`Removed #${name}`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't remove that tag.", "error");
    }
  };

  return (
    <Modal title="Manage tags" onClose={onClose}>
      <form onSubmit={handleCreate} className="flex gap-2 mb-4">
        <Input value={newTag} onChange={(e) => setNewTag(e.target.value)} placeholder="New tag name" />
        <Button type="submit" variant="primary" size="sm">
          Add
        </Button>
      </form>
      {error && <p className="text-sm text-signal-urgent mb-3">{error}</p>}

      {isLoading ? (
        <Spinner label="Loading tags…" />
      ) : tags.length === 0 ? (
        <p className="text-sm text-muted">No tags yet. Create one above.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-ink-border">
          {tags.map((tag) => (
            <li key={tag.id} className="flex items-center justify-between py-2">
              <span className="font-mono text-sm text-muted">#{tag.name}</span>
              <button
                onClick={() => handleRemove(tag.id, tag.name)}
                className="text-xs text-muted hover:text-signal-urgent transition-colors"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}
