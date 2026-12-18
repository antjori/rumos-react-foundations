import useLocalStorage from "../hooks/useLocalStorage";
import { FavoritesContext } from "./favorites-context";

export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteIds", []);

  function toggleFavorite(id) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId != id) : [...prev, id],
    );
  }

  return (
    <FavoritesContext value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext>
  );
}
