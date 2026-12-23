import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import GamePage from "../pages/GamePage";
import { ThemeProvider } from "../theme/ThemeProvider";
import {
  useGetGameBySlugQuery,
  useGetBlogPostsByGameIdQuery,
} from "../api/gameQueries";
import { BlogEntryTestData1, TestGameDTO1 } from "./utils/apiConstants";

vi.mock("../api/gameQueries", () => ({
  useGetGameBySlugQuery: vi.fn(),
  useGetBlogPostsByGameIdQuery: vi.fn(),
}));

vi.mock("../components/pages/games/ImageSwiper", () => ({
  default: ({ images }: { images: string[] }) => (
    <img src={images[0]} alt="Slideshow" />
  ),
}));

const gameQuery = vi.mocked(useGetGameBySlugQuery, { partial: true });
const logQuery = vi.mocked(useGetBlogPostsByGameIdQuery, { partial: true });

function visit(slug: string) {
  window.history.replaceState(null, "", "/" + slug);
  render(<App />);
}

beforeEach(() => {
  vi.clearAllMocks();
  gameQuery.mockReturnValue({ data: TestGameDTO1 });
  logQuery.mockReturnValue({ data: [] });
});

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

test.each([
  ["adventureExe", true, "Under construction!", "Development preview"],
  ["memory-meltdown", false, "Slideshow", "Game screenshots"],
  ["kaaxs-dawn", true, "Slideshow", "Game screenshots"],
  ["biosynth", false, TestGameDTO1.title, "Concept artwork"],
] as const)(
  "preserves the /%s route, preview and log settings",
  (slug, hasLogs, preview, caption) => {
    visit(slug);
    expect(screen.getByRole("figure")).toHaveTextContent(caption);
    expect(gameQuery).toHaveBeenCalledWith(slug);
    expect(screen.getByRole("link", { name: /All games/ })).toHaveAttribute(
      "href",
      "/",
    );
    if (preview === "Under construction!") {
      expect(screen.getByText(preview)).toBeInTheDocument();
    } else {
      expect(screen.getByAltText(preview)).toHaveAttribute("src");
    }
    if (hasLogs) expect(logQuery).toHaveBeenCalledWith(TestGameDTO1.id);
    else expect(logQuery).not.toHaveBeenCalled();
    expect(screen.queryByText("Development log")).not.toBeInTheDocument();
  },
);

test("waits for the game before requesting logs", () => {
  gameQuery.mockReturnValue({ isLoading: true });
  visit("adventureExe");
  expect(screen.getByRole("progressbar")).toBeInTheDocument();
  expect(logQuery).not.toHaveBeenCalled();
});

test("shows the game error without requesting logs", () => {
  gameQuery.mockReturnValue({
    isError: true,
    error: new Error("Missing game"),
  });
  visit("kaaxs-dawn");
  expect(screen.getByText("Missing game")).toBeInTheDocument();
  expect(logQuery).not.toHaveBeenCalled();
});

test("keeps the game visible if its logs fail", () => {
  logQuery.mockReturnValue({ isError: true });
  visit("adventureExe");
  expect(screen.getByText(TestGameDTO1.title)).toBeInTheDocument();
  expect(
    screen.getByText("Unable to load development logs."),
  ).toBeInTheDocument();
});

test("renders the game's development entries", () => {
  logQuery.mockReturnValue({
    data: [
      { ...BlogEntryTestData1, date: new Date(), gameId: TestGameDTO1.id },
    ],
  });
  visit("kaaxs-dawn");
  expect(screen.getByText(BlogEntryTestData1.blogText)).toBeInTheDocument();
});

test("passes game data to a custom preview and extra content", () => {
  render(
    <MemoryRouter>
      <GamePage
        config={{
          slug: "custom",
          label: "Custom",
          technologies: [],
          media: { Preview: ({ game }) => <div>Preview for {game.title}</div> },
          ExtraContent: ({ game }) => <div>Extras for {game.title}</div>,
        }}
      />
    </MemoryRouter>,
    { wrapper: ThemeProvider },
  );
  expect(
    screen.getByText("Preview for " + TestGameDTO1.title),
  ).toBeInTheDocument();
  expect(
    screen.getByText("Extras for " + TestGameDTO1.title),
  ).toBeInTheDocument();
});
