import { useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { ThemeContext } from "./theme-context";

export default function ThemeProvider({ children }) {
  const initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const [theme, setTheme] = useLocalStorage("theme", initialTheme);

  function toggleTheme() {
    /*const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);*/
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}
