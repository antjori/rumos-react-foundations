import { useState } from "react";

export default function MovieCard({ movie }) {
  const { title, director, rating, year } = movie;

  const [isFavorite, setIsFavorite] = useState(false);

  function toggleFavorite(){
    setIsFavorite(!isFavorite);
  }

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={toggleFavorite}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </article>
  );
}
