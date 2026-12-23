import { render, screen } from "@testing-library/react";
import { TestGameDTO1 } from "../../../utils/apiConstants";
import { ThemeProvider } from "../../../../theme/ThemeProvider";
import GameBreakdown from "../../../../components/pages/games/GameBreakdown";
import moment from "moment";

test("renders the game details and fallback artwork for an empty slideshow", () => {
  render(
    <GameBreakdown
      isMobile={false}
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
  expect(screen.getByText(TestGameDTO1.title)).toBeInTheDocument();
  expect(
    screen.getByText(TestGameDTO1.platforms.join(" | ")),
  ).toBeInTheDocument();
  expect(screen.getByText(TestGameDTO1.longDescription)).toBeInTheDocument();
  expect(screen.getByText(TestGameDTO1.status)).toBeInTheDocument();
  expect(
    screen.getByText(moment(TestGameDTO1.createdAt).format("DD-MM-YYYY")),
  ).toBeInTheDocument();
});
