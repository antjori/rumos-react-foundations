import { use } from "react";
import MovieList from "../components/MovieList";
import { FavoritesContext } from "../contexts/favorites-context";
import useMovies from "../hooks/useMovies";

export default function FavoritesPage() {
  const { movies, isLoading } = useMovies();
  const { favoriteIds, toggleFavorite } = use(FavoritesContext);

  if (isLoading) {
    return <p className="status">A carregar os Favoritos...</p>;
  }

  const favorites = movies.filter((m) => favoriteIds.includes(m.id));

  return (
    <>
      <title>{`Os Meus Favoritos (${favoriteIds.length}) · My Movies`}</title>
      <MovieList title="Os Meus Favoritos" movies={favorites} />
    </>
  );
}
