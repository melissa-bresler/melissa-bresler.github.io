import { fireEvent, render, screen } from "@testing-library/react";
import type Marquee from "react-fast-marquee";
import { useGetGamesQuery } from "../api/gameQueries";
import { TestGameDTOs } from "./utils/apiConstants";
import Home from "../pages/Home";

vi.mock("../api/gameQueries", () => ({
  useGetGamesQuery: vi.fn(),
}));

vi.mock("react-fast-marquee", () => ({
  default: ({
    children,
    autoFill,
    play,
  }: React.ComponentProps<typeof Marquee>) => (
    <div data-testid="carousel" data-fill={autoFill} data-playing={play}>
      {children}
    </div>
  ),
}));

const mockedUseGetGamesQuery = vi.mocked(useGetGamesQuery, {
  partial: true,
});

describe("home page", () => {
  test("renders page succesfully", () => {
    mockedUseGetGamesQuery.mockReturnValue({
      data: TestGameDTOs,
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<Home />);

    TestGameDTOs.forEach((game) => {
      expect(screen.getByText(game.title)).toBeInTheDocument();
      expect(screen.getByText(game.description)).toBeInTheDocument();
    });
  });

  test("fills the carousel and pauses and resumes on card hover", () => {
    mockedUseGetGamesQuery.mockReturnValue({ data: TestGameDTOs });
    render(<Home />);

    const carousel = screen.getByTestId("carousel");
    const card = screen.getByText(TestGameDTOs[0].title);
    expect(carousel).toHaveAttribute("data-fill", "true");
    expect(carousel).toHaveAttribute("data-playing", "true");
    fireEvent.mouseEnter(card);
    expect(carousel).toHaveAttribute("data-playing", "false");
    fireEvent.mouseLeave(card);
    expect(carousel).toHaveAttribute("data-playing", "true");
  });

  test("renders spinner when query is loading", () => {
    mockedUseGetGamesQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    render(<Home />);

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders error when query fails", () => {
    mockedUseGetGamesQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error("Failed to fetch"),
    });

    render(<Home />);

    expect(screen.getByText("Something went wrong!")).toBeInTheDocument();
  });
});
