import { useContext } from "react";
import { ThemeContext } from "../theme/ThemeProvider";

export function useDarkMode() {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error("useDarkMode must be used within ThemeProvider");
  }
  return theme;
}
