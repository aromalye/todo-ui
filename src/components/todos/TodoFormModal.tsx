import { useState, type FormEvent } from "react";
import type { Todo, TodoCreateInput, TodoPriority, TodoStatus } from "../../api/types";
import { TODO_PRIORITIES, TODO_STATUSES } from "../../api/types";
import { Modal } from "../common/Modal";
import { Button } from "../common/Button";
import { FieldLabel, Input, Textarea } from "../common/Input";
import { Select } from "../common/Select";
import { isoToLocalInput, localInputToIso } from "../../utils/formatDate";

interface TodoFormModalProps {
  /** Present when editing; absent when creating. */
  todo?: Todo;
  onClose: () => void;
  onSubmit: (input: TodoCreateInput) => Promise<void>;
}

/**
 * Mirrors the constraints declared on `TodoCreate`/`TodoUpdate` in the
 * backend's `app/schemas.py` -- title required (1-200 chars), description
 * capped at 5000, due_date must be in the future. Client-side validation
 * here is a UX nicety only; the backend re-validates everything
 * regardless, so nothing here needs to be perfectly exhaustive.
 */
export function TodoFormModal({ todo, onClose, onSubmit }: TodoFormModalProps) {
  const isEditing = Boolean(todo);
  const [title, setTitle] = useState(todo?.title ?? "");
  const [description, setDescription] = useState(todo?.description ?? "");
  const [status, setStatus] = useState<TodoStatus>(todo?.status ?? "pending");
  const [priority, setPriority] = useState<TodoPriority>(todo?.priority ?? "medium");
  const [dueDate, setDueDate] = useState(isoToLocalInput(todo?.due_date ?? null));
  const [tagsInput, setTagsInput] = useState(todo?.tags.map((t) => t.name).join(", ") ?? "");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Title is required.");
      return;
    }
    if (trimmedTitle.length > 200) {
      setError("Title must be 200 characters or fewer.");
      return;
    }

    const iso = localInputToIso(dueDate);
    if (iso && new Date(iso).getTime() < Date.now()) {
      setError("Due date can't be in the past.");
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: trimmedTitle,
        description: description.trim() || null,
        status,
        priority,
        due_date: iso,
        tags,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save this task.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title={isEditing ? `Edit task #${todo?.id}` : "Log a new task"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <FieldLabel htmlFor="todo-title">Title</FieldLabel>
          <Input id="todo-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} autoFocus />
        </div>

        <div>
          <FieldLabel htmlFor="todo-description">Description</FieldLabel>
          <Textarea
            id="todo-description"
            value={description ?? ""}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={5000}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <FieldLabel htmlFor="todo-status">Status</FieldLabel>
            <Select id="todo-status" value={status} onChange={(e) => setStatus(e.target.value as TodoStatus)}>
              {TODO_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replace("_", " ")}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <FieldLabel htmlFor="todo-priority">Priority</FieldLabel>
            <Select id="todo-priority" value={priority} onChange={(e) => setPriority(e.target.value as TodoPriority)}>
              {TODO_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="todo-due">Due date</FieldLabel>
          <Input id="todo-due" type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>

        <div>
          <FieldLabel htmlFor="todo-tags">Tags (comma separated)</FieldLabel>
          <Input id="todo-tags" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="work, urgent" />
        </div>

        {error && <p className="text-sm text-signal-urgent">{error}</p>}

        <div className="flex justify-end gap-2 pt-1">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Log task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
