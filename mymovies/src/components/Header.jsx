import { use } from "react";
import { FavoritesContext } from "../contexts/favorites-context";
import WindowSize from "./WindowSize";

export default function Header() {
  const { favoriteIds } = use(FavoritesContext);

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteIds.length} favoritos </p>
    </header>
  );
}
