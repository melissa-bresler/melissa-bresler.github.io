import { act, fireEvent, render, screen } from "@testing-library/react";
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
  test("renders the machine and featured project legend", () => {
    mockedUseGetGamesQuery.mockReturnValue({
      data: TestGameDTOs,
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<Home />);

    expect(
      screen.getByRole("heading", { name: "Select your game" }),
    ).toBeVisible();
    expect(
      screen.getByText(/Featured project/, { selector: "p" }),
    ).toBeVisible();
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

  test("keeps a manual pause through card hover until resumed", () => {
    mockedUseGetGamesQuery.mockReturnValue({ data: TestGameDTOs });
    render(<Home />);
    const carousel = screen.getByTestId("carousel");
    const card = screen.getByText(TestGameDTOs[0].title);
    fireEvent.click(screen.getByRole("button", { name: "Pause carousel" }));
    fireEvent.mouseEnter(card);
    fireEvent.mouseLeave(card);
    expect(carousel).toHaveAttribute("data-playing", "false");
    fireEvent.click(screen.getByRole("button", { name: "Resume carousel" }));
    expect(carousel).toHaveAttribute("data-playing", "true");
  });

  test("locks movement while the claw drops and leaves playback available", () => {
    vi.useFakeTimers();
    try {
      mockedUseGetGamesQuery.mockReturnValue({ data: TestGameDTOs });
      render(<Home />);
      fireEvent.keyDown(document.body, { key: " " });
      const move = screen.getByRole("button", { name: "Move claw right" });
      expect(move).toBeDisabled();
      expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
      expect(
        screen.getByRole("button", { name: "Pause carousel" }),
      ).toBeEnabled();
      act(() => vi.advanceTimersByTime(2000));
      expect(move).toBeEnabled();
    } finally {
      vi.useRealTimers();
    }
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
