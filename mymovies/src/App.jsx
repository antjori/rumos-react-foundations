import { Footer } from "./components/Footer";
import Header from "./components/Header";

import { useState } from "react";
import db from "../db.json";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

function App() {
  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [decade, setDecade] = useState(null);

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = db.movies.filter((m) =>
    m.title.toLowerCase().includes(text),
  );
  const decades = [null, ...(new Set(visibleMovies.map(m => Math.floor(m.year / 10) * 10).toSorted()))];

  const movies = visibleMovies;
  const myFavorites = movies.filter((m) => favoriteIds.includes(m.id));
  const bestMovies = movies.filter((m) => m.rating >= 9);
  const thisCentury = movies.filter((m) => m.year >= 2000);
  const fromTheFuture = movies.filter((m) => m.year >= 2026);
  const decadeMovies = decade === null ? visibleMovies : visibleMovies.filter((m) => m.year >= decade && m.year < decade + 10);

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
        <nav className="decades">
          {decades.map(d => (
            <button key={d} onClick={() => setDecade(d)} className={d == decade ? "active" : ""}>{d === null ? "Todas" : d}</button>
          ))}
        </nav>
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
          title={decade === null ? "Todos Os Filmes" : `Década de ${decade}`}
          movies={decade === null ? movies : decadeMovies}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
