import { useFavorites } from "../contexts/favorites-context";
import WindowSize from "./WindowSize";

export default function Header() {
  const { favoriteIds } = useFavorites();
  const favoriteCount = favoriteIds.length;

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteCount} favoritos </p>
    </header>
  );
}
