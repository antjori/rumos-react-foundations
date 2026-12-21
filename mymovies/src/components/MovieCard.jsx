import { use } from "react";
import { Link } from "react-router";
import { FavoritesContext } from "../contexts/favorites-context";

export default function MovieCard({ movie }) {
  const { id, title, director, rating, year } = movie;

  const { favoriteIds, toggleFavorite } = use(FavoritesContext);

  const isFavorite = favoriteIds.includes(id);

  return (
    <article className="card">
      <h2>
        <Link to={`/movies/${id}`}>{title}</Link>
      </h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={() => toggleFavorite(id)}>
        {isFavorite ? "💚" : "🤍"}
      </button>
    </article>
  );
}
