import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FilterBar } from "../../components/todos/FilterBar";
import type { TodoFilters } from "../../api/types";

const baseFilters: TodoFilters = {
  status: "",
  priority: "",
  tag: "",
  search: "",
  sort_by: "created_at",
  order: "desc",
  include_deleted: false,
};

describe("FilterBar", () => {
  it("debounces search input before calling onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FilterBar filters={baseFilters} onChange={onChange} />);

    await user.type(screen.getByLabelText("Search tasks"), "milk");

    // Shouldn't fire on every keystroke
    expect(onChange).not.toHaveBeenCalledWith({ search: "milk" });

    await waitFor(() => expect(onChange).toHaveBeenCalledWith({ search: "milk" }), { timeout: 1000 });
  });

  it("calls onChange immediately for status selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FilterBar filters={baseFilters} onChange={onChange} />);

    await user.selectOptions(screen.getByLabelText("Filter by status"), "completed");
    expect(onChange).toHaveBeenCalledWith({ status: "completed" });
  });

  it("toggles sort order on button click", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FilterBar filters={baseFilters} onChange={onChange} />);

    await user.click(screen.getByLabelText("Toggle sort order"));
    expect(onChange).toHaveBeenCalledWith({ order: "asc" });
  });
});
