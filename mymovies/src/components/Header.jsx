import Clock from "./Clock";
import WindowSize from "./WindowSize";

export default function Header({ favoriteCount }) {
  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteCount} favoritos </p>
      <Clock />
    </header>
  );
}
