import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieStats from './components/MovieStats';

import db from '../db.json';

function App() {
  const movies = db.movies;
  const bestMovies = db.movies.filter((m) => m.rating >= 9);
  const thisCentury = db.movies.filter((m) => m.year >= 2000);
  const fromTheFuture = db.movies.filter((m) => m.year >= 2026);

  // Exercício 3.2 (B): { 'Christopher Nolan': [ … ], 'David Fincher': [ … ], … }
  const byDirector = Object.groupBy(movies, (m) => m.director);

  // De objeto para array de pares [realizador, filmes]; só quem tem 3 ou mais filmes;
  // do que tem mais para o que tem menos e, em caso de empate, por ordem alfabética.
  const topDirectors = Object.entries(byDirector)
    .filter(([, films]) => films.length >= 3)
    .toSorted(([nameA, filmsA], [nameB, filmsB]) => filmsB.length - filmsA.length || nameA.localeCompare(nameB));

  return (
    <>
      <main className="app">
        <Header />
        <MovieStats movies={movies} />
        <MovieList title="Os Melhores" movies={bestMovies} />
        <MovieList title="Deste Século" movies={thisCentury} />
        <MovieList title="Do Futuro" movies={fromTheFuture} />
        <MovieList title="Todos Os Filmes" movies={movies} />

        {/* Uma lista por realizador: o mesmo MovieList, com a key no elemento do map */}
        {topDirectors.map(([director, films]) => (
          <MovieList key={director} title={director} movies={films} />
        ))}
      </main>
      <Footer />
    </>
  );
}

export default App;
