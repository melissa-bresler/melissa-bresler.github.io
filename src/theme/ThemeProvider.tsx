import {
  createContext,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";

interface ThemeContextValue {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

function readTheme() {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(readTheme);

  useLayoutEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
    return () => document.body.classList.remove("dark-mode");
  }, [isDarkMode]);

  function toggleDarkMode() {
    const next = !isDarkMode;
    setIsDarkMode(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Keep the toggle usable when browser storage is blocked.
    }
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
