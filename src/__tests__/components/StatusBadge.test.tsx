import { render, screen } from "@testing-library/react";
import StatusBadge from "../../components/StatusBadge";

describe("StatusBadge", () => {
  test.each([
    ["Complete", "bg-current/5", "border-current/40"],
    ["In Development", "bg-arcade-yellow/15", "border-arcade-yellow-dark/70"],
    ["In development", "bg-arcade-yellow/15", "border-arcade-yellow-dark/70"],
    ["Planning", "bg-arcade-pink/10", "border-arcade-pink/50"],
    ["On hold", "bg-current/5", "border-current/40"],
  ])("tints the whole badge for %s", (status, background, border) => {
    render(<StatusBadge status={status} />);
    const badge = screen.getByText(status);
    expect(badge).toHaveClass(background, border);
    expect(badge.querySelector('[aria-hidden="true"]')).toHaveClass(
      "bg-current",
    );
  });
});
