import { mockUseIsMobile } from "./utils/mockHooks";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ghosts from "../assets/pages/about/ghosts.png";
import colouredGhosts from "../assets/pages/about/ghosts-coloured.png";
import { ThemeProvider } from "../theme/ThemeProvider";
import About from "../pages/About";

beforeEach(() => {
  mockUseIsMobile(false);
});

afterEach(() => {
  vi.restoreAllMocks();
});

vi.mock("../components/PacmanEasterEgg/usePellets", () => ({
  usePellets: () => ({
    pellets: [],
    setPellets: vi.fn(),
  }),
}));

vi.mock("../components/PacmanEasterEgg/usePacmanAnimation", () => ({
  usePacmanAnimation: vi.fn(),
}));

describe("about page", () => {
  test("renders component on desktop", () => {
    render(<About />, { wrapper: ThemeProvider });

    expect(
      screen.getByRole("heading", { name: "About Me", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/I’m a software developer/)).toBeInTheDocument();
    expect(screen.getByAltText("Arcade machine")).toBeInTheDocument();
    expect(screen.getByText(/Outside of my day job/)).toBeInTheDocument();
  });

  test("renders component on mobile", () => {
    mockUseIsMobile(true);
    render(<About />, { wrapper: ThemeProvider });

    expect(
      screen.getByRole("heading", { name: "About Me", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/I’m a software developer/)).toBeInTheDocument();
    expect(
      screen.getByAltText("Portrait of Melissa Bresler"),
    ).toBeInTheDocument();
    expect(screen.queryByAltText("Arcade machine")).not.toBeInTheDocument();
    expect(screen.queryByText(/Outside of my day job/)).not.toBeInTheDocument();
  });

  test("keeps the original coloured ghosts in dark mode", () => {
    localStorage.setItem("theme", "dark");
    render(<About />, { wrapper: ThemeProvider });
    expect(screen.getByAltText("Arcade ghosts")).toHaveAttribute(
      "src",
      colouredGhosts,
    );
  });

  test("clicking Pac-Man swaps the ghosts and saves the theme in both directions", async () => {
    render(<About />, { wrapper: ThemeProvider });
    const toggle = screen.getByRole("button", { name: "Hidden Pac-Man" });
    const illustration = screen.getByAltText("Arcade ghosts");
    expect(illustration).toHaveAttribute("src", ghosts);

    fireEvent.click(toggle);
    await waitFor(() =>
      expect(illustration).toHaveAttribute("src", colouredGhosts),
    );
    expect(localStorage.getItem("theme")).toBe("dark");

    fireEvent.click(toggle);
    await waitFor(() => expect(illustration).toHaveAttribute("src", ghosts));
    expect(localStorage.getItem("theme")).toBe("light");
  });
});
