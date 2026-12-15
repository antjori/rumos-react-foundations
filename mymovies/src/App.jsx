import { Footer } from "./components/Footer";
import Header from "./components/Header";

import { useEffect, useState } from "react";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState(
    () => JSON.parse(localStorage.getItem("favoriteIds")) ?? [],
  );
  const [decade, setDecade] = useState(null);

  useEffect(() => {
    async function loadMovies() {
      await new Promise((resolve) => setTimeout(resolve, 2000)); // simula 2s de latência servidor

      try {
        //const res = await fetch("http://localhost:8081/movies");
        /*const res = await fetch("/api/movies", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });*/
        const res = await fetch("/api/movies");

        if (!res.ok) {
          throw new Error(
            `An error occurred while requesting movies ${res.status}`,
          );
        }
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, []);

  useEffect(() => {
    document.title = `My Movies (${favoriteIds.length} ❤️)`;
    if (query.length !== 0) {
      document.title += ` · "${query}"`;
    }
  }, [favoriteIds, query]);

  useEffect(() => {
    localStorage.setItem("favoriteIds", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(text),
  );
  const decades = [
    null,
    ...new Set(
      visibleMovies.map((m) => Math.floor(m.year / 10) * 10).toSorted(),
    ),
  ];

  const myFavorites = movies.filter((m) => favoriteIds.includes(m.id));
  const bestMovies = movies.filter((m) => m.rating >= 9);
  const thisCentury = movies.filter((m) => m.year >= 2000);
  const fromTheFuture = movies.filter((m) => m.year >= 2026);
  const decadeMovies =
    decade === null
      ? visibleMovies
      : visibleMovies.filter((m) => m.year >= decade && m.year < decade + 10);

  function toggleFavorite(id) {
    const updatedFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((favId) => favId != id) // se existir, remove
      : [...favoriteIds, id]; // se não existir, adiciona
    setFavoriteIds(updatedFavorites);
  }

  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return (
        <p className="status error">
          Não foi possível carregar os filmes ({error}).
        </p>
      );
    }
    return (
      <>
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
          movies={visibleMovies}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      </>
    );
  }

  return (
    <>
      <main className="app">
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        <nav className="decades">
          {decades.map((d) => (
            <button
              key={d}
              onClick={() => setDecade(d)}
              className={d == decade ? "active" : ""}
            >
              {d === null ? "Todas" : d}
            </button>
          ))}
        </nav>
        <>{renderContent()}</>
      </main>
      <Footer />
    </>
  );
}

export default App;
