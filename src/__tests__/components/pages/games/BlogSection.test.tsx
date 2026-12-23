import { render, screen } from "@testing-library/react";
import { BlogEntriesTestData } from "../../../utils/apiConstants";
import BlogSection from "../../../../components/pages/games/BlogSection";

describe("blog section component", () => {
  test("shows a single entry without the timeline", () => {
    render(<BlogSection entries={BlogEntriesTestData.slice(0, 1)} />);
    expect(
      screen.getByRole("heading", { name: "Development log" }),
    ).toBeVisible();
    expect(
      screen
        .getByRole("article")
        .parentElement!.querySelector(":scope > span[aria-hidden]"),
    ).toBeNull();
  });

  test("renders the entries in API order with timeline markers", () => {
    render(<BlogSection entries={BlogEntriesTestData} />);

    const items = screen
      .getAllByRole("article")
      .map((article) => article.parentElement!);
    BlogEntriesTestData.forEach((entry, index) => {
      expect(items[index]).toHaveTextContent(entry.blogText);
      expect(
        items[index].querySelector(":scope > span[aria-hidden]"),
      ).toBeTruthy();
    });
  });
});
