import { act, renderHook } from "@testing-library/react";
import { useDarkMode } from "../hooks/useDarkMode";
import { ThemeProvider } from "../theme/ThemeProvider";

function renderTheme() {
  return renderHook(useDarkMode, { wrapper: ThemeProvider });
}

describe("ThemeProvider", () => {
  test("defaults to light without saving a preference", () => {
    const { result } = renderTheme();
    expect(result.current.isDarkMode).toBe(false);
    expect(document.body).not.toHaveClass("dark-mode");
    expect(localStorage.getItem("theme")).toBeNull();
  });

  test("restores the saved theme and updates the body when toggled", () => {
    localStorage.setItem("theme", "dark");
    const { result, unmount } = renderTheme();
    expect(result.current.isDarkMode).toBe(true);
    expect(document.body).toHaveClass("dark-mode");

    act(() => result.current.toggleDarkMode());
    expect(document.body).not.toHaveClass("dark-mode");
    expect(localStorage.getItem("theme")).toBe("light");
    act(() => result.current.toggleDarkMode());
    expect(document.body).toHaveClass("dark-mode");
    unmount();
    expect(document.body).not.toHaveClass("dark-mode");
    expect(renderTheme().result.current.isDarkMode).toBe(true);
  });

  test("still switches themes if storage is unavailable", () => {
    const blocked = () => {
      throw new Error("Storage blocked");
    };
    vi.spyOn(localStorage, "getItem").mockImplementation(blocked);
    vi.spyOn(localStorage, "setItem").mockImplementation(blocked);
    const { result } = renderTheme();
    act(() => result.current.toggleDarkMode());
    expect(result.current.isDarkMode).toBe(true);
    expect(document.body).toHaveClass("dark-mode");
  });
});
