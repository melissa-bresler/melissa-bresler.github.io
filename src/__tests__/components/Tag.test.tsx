import { render, screen } from "@testing-library/react";
import Tag from "../../components/Tag";

test("renders a topic as a non-interactive label", () => {
  render(<Tag>UI design</Tag>);
  expect(screen.getByText("UI design")).toBeInTheDocument();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
