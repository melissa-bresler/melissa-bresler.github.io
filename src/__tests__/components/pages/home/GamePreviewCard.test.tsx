import { fireEvent, render, screen } from "@testing-library/react";
import GamePreviewCard from "../../../../components/pages/home/GamePreviewCard";
import { TestGameDTO1 } from "../../../utils/apiConstants";

const game = { ...TestGameDTO1, slug: "kaaxs-dawn", platforms: ["PC"] };

describe("GamePreviewCard", () => {
  test("shows the artwork, description, platform, tools and status", () => {
    render(<GamePreviewCard {...game} onExplore={vi.fn()} />);
    expect(screen.getByRole("heading")).toHaveTextContent(game.title);
    expect(screen.getByRole("img", { name: game.title })).toHaveAttribute(
      "src",
      `/${game.logo}`,
    );
    expect(screen.getByText(game.description)).toBeInTheDocument();
    expect(screen.getByText("PC · Unity / C#")).toBeInTheDocument();
    expect(screen.getByText(game.status)).toBeInTheDocument();
    expect(screen.queryByTitle("Featured project")).not.toBeInTheDocument();
  });

  test("marks featured games and uses the matching technology", () => {
    render(
      <GamePreviewCard
        {...game}
        starred
        slug="memory-meltdown"
        platforms={["iOS"]}
        onExplore={vi.fn()}
      />,
    );
    expect(screen.getByTitle("Featured project")).toBeInTheDocument();
    expect(screen.getByText("iOS · Swift")).toBeInTheDocument();
  });

  test("shows only the platform for an unconfigured game", () => {
    render(<GamePreviewCard {...game} slug="new-game" onExplore={vi.fn()} />);
    expect(screen.getByText("PC")).toBeInTheDocument();
  });

  test("opens the preview from an accessible Explore button", () => {
    const onExplore = vi.fn();
    render(<GamePreviewCard {...game} onExplore={onExplore} />);
    const button = screen.getByRole("button", {
      name: `Explore ${game.title}`,
    });
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    fireEvent.click(button);
    expect(onExplore).toHaveBeenCalledTimes(1);
  });
});
