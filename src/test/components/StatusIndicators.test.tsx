import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusLed } from "../../components/todos/StatusLed";
import { PriorityBadge } from "../../components/todos/PriorityBadge";

describe("StatusLed", () => {
  it("renders the human-readable label for each status", () => {
    render(<StatusLed status="in_progress" />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
  });

  it("can hide the label, showing only the indicator", () => {
    render(<StatusLed status="completed" showLabel={false} />);
    expect(screen.queryByText("Completed")).not.toBeInTheDocument();
  });
});

describe("PriorityBadge", () => {
  it.each([
    ["low", "Low"],
    ["medium", "Medium"],
    ["high", "High"],
    ["urgent", "Urgent"],
  ] as const)("renders %s priority as %s", (priority, label) => {
    render(<PriorityBadge priority={priority} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
