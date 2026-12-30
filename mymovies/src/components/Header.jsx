import { use } from "react";
import { NavLink } from "react-router";
import { FavoritesContext } from "../contexts/favorites-context";
import { ThemeContext } from "../contexts/theme-context";
import WindowSize from "./WindowSize";

export default function Header() {
  const { favoriteIds } = use(FavoritesContext);

  const { theme, toggleTheme } = use(ThemeContext);

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteIds.length} favoritos </p>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
      </button>
      <nav className="nav">
        <NavLink to="/"> 🎬 Filmes</NavLink>
        <NavLink to="/series">📺 Séries</NavLink>
        <NavLink to="/favorites"> 💚 Favoritos</NavLink>
        <NavLink to="/movies/new"> ➕ adicionar</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
