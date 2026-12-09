import { Footer } from "./components/Footer";
import Header from "./components/Header";

import { useState } from "react";
import db from "../db.json";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

function App() {
  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState([]);

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = db.movies.filter((m) =>
    m.title.toLowerCase().includes(text),
  );

  const movies = visibleMovies;
  const myFavorites = movies.filter((m) => favoriteIds.includes(m.id));
  const bestMovies = movies.filter((m) => m.rating >= 9);
  const thisCentury = movies.filter((m) => m.year >= 2000);
  const fromTheFuture = movies.filter((m) => m.year >= 2026);

  function toggleFavorite(id) {
    const updatedFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((favId) => favId != id) // se existir, remove
      : [...favoriteIds, id]; // se não existir, adiciona
    setFavoriteIds(updatedFavorites);
  }

  return (
    <>
      <main className="app">
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        <MovieList
          title="Os meus favoritos"
          movies={myFavorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <MovieList
          title="Os Melhores"
          movies={bestMovies}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <MovieList
          title="Deste Século"
          movies={thisCentury}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <MovieList
          title="Do Futuro"
          movies={fromTheFuture}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <MovieList
          title="Todos Os Filmes"
          movies={movies}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
