import { createContext, use } from "react";

export const ThemeContext = createContext(null);

export function useTheme() {
  const ctx = use(ThemeContext);

  if (!ctx) {
    throw new Error(
      "useTheme() tem de ser utilizado dentro de um provider <ThemeProvider></ThemeProvider>",
    );
  }

  return ctx;
}
