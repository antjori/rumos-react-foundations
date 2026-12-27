import { use } from "react";
import { useNavigate, useParams } from "react-router";
import RatingForm from "../components/RatingForm";
import { FavoritesContext } from "../contexts/favorites-context";
import useMovie from "../hooks/useMovie";

export default function MovieDetailsPage() {
  async function deleteMovie() {
    await fetch(`http://localhost:3000/movies/${movie.id}`, {
      method: "DELETE",
    });
    navigate("/"); // de volta à lista
  }

  const { id } = useParams();
  const navigate = useNavigate();
  /*const { movies, isLoading } = useMovies();*/
  const { movie, isLoading, error } = useMovie(id);
  const { favoriteIds, toggleFavorite } = use(FavoritesContext);

  if (isLoading) {
    return <p className="status">A carregar o Filme ....</p>;
  }

  /*const movie = movies.find((m) => m.id === id);*/

  if (error || !movie) {
    return <p className="status error">Não há nenhum filme com o id {id}</p>;
  }

  const isFavorite = favoriteIds.includes(movie.id);

  return (
    <article className="movie-details">
      <title>{`${movie.title} · My Movies`}</title>
      <button className="back" onClick={() => navigate(-1)}>
        ← Voltar
      </button>
      <h2>{movie.title}</h2>
      <p className="subtitle">
        {movie.director} · {movie.year}
      </p>
      <button className="favorite" onClick={() => toggleFavorite(movie.id)}>
        {isFavorite ? "💚" : "🤍"}
      </button>
      <RatingForm movie={movie} />
      <form action={deleteMovie}>
        <button type="submit">🗑️ Apagar o filme</button>
      </form>
    </article>
  );
}
