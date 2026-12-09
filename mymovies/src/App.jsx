
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';

import db from '../db.json';
import MovieList from './components/MovieList';
import { useState } from 'react';

function App() {

  const [query, setQuery] = useState('');

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = db.movies.filter( m => m.title.toLowerCase().includes(text));


  const movies = visibleMovies
  const bestMovies = visibleMovies.filter( m => m.rating >= 9);
  const thisCentury = visibleMovies.filter( m => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter( m => m.year >= 2026);

  return (
    <>
      <main className="app">
        <Header />
        <div className='search'>
          <input 
            type="search" 
            placeholder='pesquisar por titulo' 
            value={query}
            onChange={ (event) => setQuery(event.target.value) }
          />
        </div>
        <MovieList title='Os Melhores' movies={bestMovies} />
        <MovieList title='Deste Século' movies={thisCentury} />
        <MovieList title='Do Futuro' movies={fromTheFuture} />
        <MovieList title='Todos Os Filmes' movies={movies} />
      </main>
      <Footer />
    </>
  )
}

export default App
