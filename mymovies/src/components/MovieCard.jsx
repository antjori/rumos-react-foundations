import { useState } from "react";

export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  /*const [isFavorite, setIsFavorite] = useState(false);

  function toggleFavorite() {
    setIsFavorite(!isFavorite);
  }*/

  const { title, director, rating, year } = movie;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={onToggleFavorite}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </article>
  );
}
