// SOLUÇÃO do EXTRA do 3.1 (publicar na sessão 4): ordenar pelo rating com uma prop opcional.
// Como usar no App.jsx: basta acrescentar sortByRating às listas que queremos ordenar.
//   <MovieList title="Os Melhores" movies={bestMovies} sortByRating />
//   <MovieList title="Todos Os Filmes" movies={movies} />   ← sem a prop: fica pela ordem original
// Uma prop sem valor é o mesmo que sortByRating={true}.
import MovieCard from './MovieCard.jsx';

// Filmes sem rating (null) contam como -1, para ficarem no fim.
const byRatingDesc = (a, b) => (b.rating ?? -1) - (a.rating ?? -1);

// sortByRating = false: valor por omissão, como um parâmetro opcional.
function MovieList({ title, movies, sortByRating = false }) {
  // toSorted devolve um array novo: as props não se alteram.
  const visibleMovies = sortByRating ? movies.toSorted(byRatingDesc) : movies;

  return (
    <section>
      <h2 className="section-title">
        {title} <small>({movies.length})</small>
      </h2>
      {visibleMovies.length === 0 ? (
        <p className="empty">Nenhum filme</p>
      ) : (
        <div className="grid">
          {visibleMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieList;
