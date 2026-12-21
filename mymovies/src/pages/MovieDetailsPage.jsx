import { useNavigate, useParams } from "react-router"
import useMovies from '../hooks/useMovies';
import { use } from "react";
import { FavoritesContext } from '../contexts/favorites-context';


export default function MovieDetailsPage() {

    const {id} = useParams();
    const navigate = useNavigate();
    const {movies, isLoading} = useMovies();
    const {favoriteIds, toggleFavorite} = use(FavoritesContext);


    if(isLoading){
        return <p className="status">A carregar o Filme ....</p>
    }

    const movie = movies.find( m => m.id === id);

    if(!movie){
        return <p className="status error">Não Ha filme com o id : {id}</p>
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
      <span className={`badge ${movie.rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {movie.rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={() => toggleFavorite(movie.id)}>
        {isFavorite ? "💚" : "🤍"}
      </button>
    </article>
  )
}
