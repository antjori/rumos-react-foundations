
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
// import { TraineeCard } from './components/TraineeCard';

import db from '../db.json';
import MovieList from './components/MovieList';


function App() {

  const bestMovies = db.movies.filter(m => m.rating >= 9);
  const ofThisCentury = db.movies.filter(m => m.year >= 2000);
  const ofTheFuture = db.movies.filter(m => m.year >= 2026);

  return (
    <main className="app">
      <Header />
      <MovieList title='Os melhores' movies={bestMovies} sortByRating/>
      <MovieList title='Deste século' movies={ofThisCentury}/>
      <MovieList title='Do futuro' movies={ofTheFuture}/>
      <MovieList title='Todos os filmes' movies={db.movies}/>
      {/*<section className="grid">*/}
        {/*<MovieCard movie={..db.movies[0]}/>*/}
        {/*<MovieCard movie={db.movies[0]}/>
        <MovieCard movie={db.movies[1]}/>
        <MovieCard movie={db.movies[2]}/>*/}
        {/*{bestMovies.map(m => (
          <MovieCard key={m.id} movie={m}/>
        ))}
      </section>*/}
      <Footer/>
    </main>
  )
}

export default App
