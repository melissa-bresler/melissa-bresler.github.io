import { fireEvent, render, screen } from "@testing-library/react";
import BlogEntry from "../../../../components/pages/games/BlogEntry";
import { BlogEntryTestData1 as entry } from "../../../utils/apiConstants";

describe("development log entry", () => {
  test("shows the title, tags and date without repeating key changes", () => {
    render(
      <BlogEntry
        data={{
          ...entry,
          title: "Saving progress",
          tags: ["UI", "Persistence"],
        }}
      />,
    );
    expect(screen.getByText("UI")).toBeVisible();
    expect(screen.getByText("Persistence")).toBeVisible();
    expect(screen.queryByText(entry.keyChanges[0])).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Saving progress" }),
    ).toBeVisible();
    expect(screen.getByText("24 February 2026")).toHaveAttribute(
      "datetime",
      "2026-02-24",
    );
  });

  test("opens and closes the full-size image", () => {
    render(<BlogEntry data={entry} />);
    fireEvent.click(screen.getByRole("button", { name: /Enlarge/ }));
    expect(screen.getByRole("dialog", { name: entry.imageAlt })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Close viewer" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("uses a placeholder for blank or failed images and recovers for a new image", () => {
    const { rerender } = render(<BlogEntry data={{ ...entry, image: " " }} />);
    expect(screen.getByText("Image unavailable")).toBeVisible();
    rerender(<BlogEntry data={entry} />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByText("Image unavailable")).toBeVisible();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<BlogEntry data={{ ...entry, image: "replacement.png" }} />);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/replacement.png");
  });
});
