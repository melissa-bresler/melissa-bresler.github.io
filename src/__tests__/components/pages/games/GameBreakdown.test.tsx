import { render, screen } from "@testing-library/react";
import { TestGameDTO1 } from "../../../utils/apiConstants";
import { ThemeProvider } from "../../../../theme/ThemeProvider";
import GameBreakdown from "../../../../components/pages/games/GameBreakdown";

test("renders the game details and fallback artwork for an empty slideshow", () => {
  render(
    <GameBreakdown
      gameData={TestGameDTO1}
      config={{
        slug: "testGame",
        label: "Test Game",
        technologies: ["Unity", "C#"],
        media: { artwork: "fallback.png", images: [] },
      }}
    />,
    { wrapper: ThemeProvider },
  );
  expect(screen.getByAltText("Test Game")).toHaveAttribute(
    "src",
    "fallback.png",
  );
  expect(screen.getByText("Unity")).toBeInTheDocument();
  expect(screen.getByText("C#")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: TestGameDTO1.title, level: 1 }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(TestGameDTO1.platforms.join(" · ")),
  ).toBeInTheDocument();
  expect(screen.getByText(TestGameDTO1.longDescription)).toBeInTheDocument();
  expect(screen.getByText(TestGameDTO1.status)).toBeInTheDocument();
  expect(screen.getByText("February 2026")).toBeInTheDocument();
});

test("combines genre and platform and shows a UTC project month", () => {
  render(
    <GameBreakdown
      gameData={{
        ...TestGameDTO1,
        platforms: ["PC"],
        createdAt: new Date("2024-07-01T00:00:00Z"),
      }}
      config={{
        slug: "example",
        label: "Example",
        genre: "3D adventure",
        technologies: [],
        media: { artwork: "art.png" },
      }}
    />,
  );
  expect(screen.getByText("3D adventure · PC")).toBeInTheDocument();
  expect(screen.getByText("July 2024")).toHaveAttribute("datetime", "2024-07");
  expect(screen.queryByText("Built with")).not.toBeInTheDocument();
});
