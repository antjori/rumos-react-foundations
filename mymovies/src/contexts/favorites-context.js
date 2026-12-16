import { createContext, use } from "react";

export const FavoritesContext = createContext(null);

export function useFavorites() {
  const ctx = use(FavoritesContext);

  if (!ctx) {
    throw new Error(
      "useFavorites() tem de ser utilizado dentro de um provider <FavoritesProvider></FavoritesProvider>",
    );
  }

  return ctx;
}
