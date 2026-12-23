import { render, screen } from "@testing-library/react";
import { TestGameDTO1 } from "../../../utils/apiConstants";
import { ThemeProvider } from "../../../../theme/ThemeProvider";
import GameBreakdown from "../../../../components/pages/games/GameBreakdown";
import { useGetGameBySlugQuery } from "../../../../api/gameQueries";
import moment from "moment";

vi.mock("../../../../api/gameQueries", () => ({
  useGetGameBySlugQuery: vi.fn(),
}));

const mockedUseGetGameBySlugQuery = vi.mocked(useGetGameBySlugQuery, {
  partial: true,
});

describe("game breakdown component", () => {
  test("renders component succesfully", () => {
    mockedUseGetGameBySlugQuery.mockReturnValue({
      data: TestGameDTO1,
      isLoading: false,
      isError: false,
      error: null,
    });

    render(
      <GameBreakdown
        isMobile={false}
        technologies={["Unity", "C#"]}
        gameArt={{
          src: "srcString",
          alt: "altString",
        }}
        name={"testGame"}
        setGameId={() => {}}
      />,
      { wrapper: ThemeProvider },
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

  test("renders spinner when query is loading", () => {
    mockedUseGetGameBySlugQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    render(
      <GameBreakdown
        isMobile={false}
        technologies={[]}
        gameArt={{
          src: "srcString",
          alt: "altString",
        }}
        name={"testGame"}
        setGameId={() => {}}
      />,
      { wrapper: ThemeProvider },
    );

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  test("renders error when query fails", () => {
    mockedUseGetGameBySlugQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new Error("Failed to fetch"),
    });

    render(
      <GameBreakdown
        isMobile={false}
        technologies={[]}
        gameArt={{
          src: "srcString",
          alt: "altString",
        }}
        name={"testGame"}
        setGameId={() => {}}
      />,
      { wrapper: ThemeProvider },
    );

    expect(screen.getByText("Something went wrong!")).toBeInTheDocument();
  });
});
